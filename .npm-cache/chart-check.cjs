const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { webcrypto } = require('node:crypto')
const { JSDOM, VirtualConsole } = require('./test-dom/node_modules/jsdom')
const dist = process.argv[2] || 'dist'
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const bundle = fs.readFileSync(path.join(dist, html.match(/src="(\/assets\/[^"]+\.js)"/)[1]), 'utf8')
const values = new Map()
const key = 'rollcall.workspace.v1'
const errors = []
const externalCalls = []
const windows = []
const images = new WeakMap()
const downloads = []
let timeOffset = 0

const query = (win, selector) => win.document.querySelector(selector)
const all = (win, selector) => [...win.document.querySelectorAll(selector)]
const text = element => element?.textContent.replace(/\s+/g, ' ').trim()
const content = win => text(win.document.body)
const byText = (win, selector, label) => all(win, selector).find(element => text(element) === label)
const db = () => JSON.parse(values.get(key))
const tbody = win => all(win, 'table tbody tr')
const row = (win, value) => tbody(win).find(item => text(item).includes(value))

function open(route, storedAccountId) {
  const console = new VirtualConsole()
  for (const event of ['jsdomError', 'error', 'warn']) {
    console.on(event, (...args) => errors.push(args.map(String).join(' ')))
  }
  const { window: win } = new JSDOM(html, {
    url: 'http://127.0.0.1:4173' + route, runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: console,
  })
  windows.push(win)
  const now = win.Date.now.bind(win.Date)
  win.Date.now = () => now() + timeOffset
  Object.defineProperty(win, 'localStorage', { value: {
    getItem: name => values.get(name) ?? null,
    setItem(name, value) {
      const oldValue = values.get(name)
      values.set(name, value)
      if (oldValue === value) return
      for (const other of windows) {
        if (other !== win) {
          other.dispatchEvent(new other.StorageEvent('storage', { key: name, oldValue, newValue: value }))
        }
      }
    },
  } })
  Object.defineProperty(win, 'crypto', { value: webcrypto })
  if (storedAccountId) win.sessionStorage.setItem('rollcall.account.v1', storedAccountId)
  win.fetch = async resource => {
    externalCalls.push(String(resource))
    throw new Error('Unexpected HTTP call')
  }
  win.scrollTo = () => {}
  win.HTMLCanvasElement.prototype.getContext = function () {
    const canvas = this
    return {
      set fillStyle(value) { this.color = value },
      fillRect(x, y, width, height) {
        if (this.color === '#ffffff') images.set(canvas, [])
        else if (this.color === '#172b4d') images.get(canvas).push({ x, y, width, height })
      },
    }
  }
  const blobs = new Map()
  let blobId = 0
  win.URL.createObjectURL = blob => {
    const href = 'blob:verified-' + (++blobId)
    blobs.set(href, blob)
    return href
  }
  win.URL.revokeObjectURL = href => blobs.delete(href)
  const anchorClick = win.HTMLAnchorElement.prototype.click
  win.HTMLAnchorElement.prototype.click = function () {
    if (this.hasAttribute('download')) downloads.push({ name: this.download, blob: blobs.get(this.href), win })
    else anchorClick.call(this)
  }
  const dialogPrototype = Object.getPrototypeOf(win.document.createElement('dialog'))
  dialogPrototype.showModal = function () { this.setAttribute('open', '') }
  dialogPrototype.close = function () { this.removeAttribute('open') }
  win.eval(bundle)
  return win
}

async function waitFor(check, label) {
  for (let attempt = 0; attempt < 160; attempt++) {
    const found = check()
    if (found) return found
    await new Promise(resolve => setTimeout(resolve, 15))
  }
  throw new Error('Timed out: ' + label + '\n' + errors.join('\n') + '\n' +
    windows.map(win => win.location.pathname + ' ' + text(query(win, 'h1'))).join('\n'))
}
const heading = (win, label) => waitFor(() => byText(win, 'h1', label), label)
const includes = (win, phrase) => waitFor(() => content(win).includes(phrase), phrase)
const excludes = (win, phrase) => waitFor(() => !content(win).includes(phrase), 'absence of ' + phrase)
async function click(win, label, selector = 'button') {
  const node = await waitFor(() => byText(win, selector, label), label)
  assert.ok(!node.disabled, label + ' is enabled')
  node.click()
}
async function press(win, selector) {
  const node = await waitFor(() => query(win, selector), selector)
  assert.ok(!node.disabled, selector + ' is enabled')
  node.click()
}
function setInput(win, field, value) {
  const input = typeof field === 'string' ? query(win, field) : field
  assert.ok(input, String(field))
  const proto = Object.getPrototypeOf(input)
  Object.getOwnPropertyDescriptor(proto, 'value').set.call(input, value)
  input.dispatchEvent(new win.Event(input.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }))
}
function label(win, name, selector = 'select') {
  const found = all(win, 'label').find(node => text(node.firstElementChild) === name)
  assert.ok(found, name)
  const control = found.querySelector(selector)
  assert.ok(control, name + ' ' + selector)
  return control
}
function select(win, name, value) { setInput(win, label(win, name), value) }
function fill(win, entries, scope = '') {
  for (const [name, value] of Object.entries(entries)) setInput(win, scope + '[name="' + name + '"]', value)
}
function route(win, target) {
  win.history.pushState({}, '', target)
  win.dispatchEvent(new win.PopStateEvent('popstate', { state: {} }))
}
async function go(win, target, title) { route(win, target); await heading(win, title) }
function metric(win, title) {
  const found = all(win, '.metric').find(node => text(node.querySelector('.metric-label')) === title)
  return text(found?.querySelector('strong'))
}
const numericMetric = (win, title) => Number(metric(win, title)?.replaceAll(',', ''))

async function login(role, expected, custom) {
  const win = open(custom ? '/login' : '/login?role=' + role)
  await heading(win, 'Sign in to Rollcall')
  if (custom) {
    setInput(win, 'input[type=email]', custom.email)
    setInput(win, 'input[type=password]', custom.password)
  } else await waitFor(() => query(win, 'input[type=email]')?.value, role + ' preset credentials')
  await click(win, 'Sign in')
  await heading(win, expected)
  return win
}

async function csvFrom(win, action) {
  const count = downloads.length
  await click(win, action)
  assert.equal(downloads.length, count + 1)
  const { name, blob } = downloads.at(-1)
  assert.equal(blob.type, 'text/csv;charset=utf-8')
  const bytes = await new Promise((resolve, reject) => {
    const reader = new win.FileReader()
    reader.onload = () => resolve(new Uint8Array(reader.result))
    reader.onerror = reject
    reader.readAsArrayBuffer(blob)
  })
  assert.deepEqual([...bytes.slice(0, 3)], [239, 187, 191])
  return { name, rows: Buffer.from(bytes.slice(3)).toString('utf8').split('\r\n') }
}

function decodeVersionOneQr(canvas) {
  const squares = images.get(canvas)
  assert.ok(squares.length > 100)
  const size = 21
  const scale = Math.floor(canvas.width / (size + 8))
  const origin = Math.floor((canvas.width - scale * size) / 2)
  const matrix = Array.from({ length: size }, () => Array(size).fill(0))
  for (const { x, y, width, height } of squares) {
    assert.equal(width, scale)
    assert.equal(height, scale)
    assert.equal((x - origin) % scale, 0)
    assert.equal((y - origin) % scale, 0)
    matrix[(y - origin) / scale][(x - origin) / scale] = 1
  }
  const rows = [0, 1, 2, 3, 4, 5, 7, 8, 14, 15, 16, 17, 18, 19, 20]
  const format = rows.reduce((bits, y, i) => bits | (matrix[y][8] << i), 0)
  const mask = [0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0].indexOf(format)
  assert.ok(mask >= 0, 'valid format information for QR error correction level M')
  const bitStream = []
  let upward = true
  for (let col = size - 1; col > 0; col -= 2) {
    if (col === 6) col--
    for (let step = 0; step < size; step++) {
      const y = upward ? size - 1 - step : step
      for (const x of [col, col - 1]) {
        const reserved = y === 6 || x === 6 || (y <= 8 && (x <= 8 || x >= 13)) || (y >= 13 && x <= 8)
        if (reserved) continue
        const product = y * x
        const masks = [
          (y + x) % 2 === 0, y % 2 === 0, x % 3 === 0, (y + x) % 3 === 0,
          (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0, product % 2 + product % 3 === 0,
          (product % 2 + product % 3) % 2 === 0, ((y + x) % 2 + product % 3) % 2 === 0,
        ]
        bitStream.push(matrix[y][x] ^ Number(masks[mask]))
      }
    }
    upward = !upward
  }
  assert.equal(bitStream.length, 208)
  const number = (start, length) => parseInt(bitStream.slice(start, start + length).join(''), 2)
  assert.equal(number(0, 4), 4)
  const length = number(4, 8)
  assert.equal(length, 14)
  const codewords = Array.from({ length: 26 }, (_, i) => number(i * 8, 8))
  function multiply(left, right) {
    let result = 0
    while (right) {
      if (right & 1) result ^= left
      right >>= 1
      left <<= 1
      if (left & 256) left ^= 0x11d
    }
    return result
  }
  let root = 1
  for (let i = 0; i < 10; i++) {
    assert.equal(codewords.reduce((value, coefficient) => multiply(value, root) ^ coefficient, 0), 0)
    root = multiply(root, 2)
  }
  return String.fromCharCode(...Array.from({ length }, (_, i) => number(12 + i * 8, 8)))
}

async function main() {
  const win = await login('faculty', 'Welcome, Dr. Kapoor')
  await click(win, 'Analytics', '.nav-link')
  await heading(win, 'Attendance analytics')
  for (const weeks of [4, 6, 8]) {
    select(win, 'Trend range', String(weeks))
    await includes(win, 'last ' + weeks + ' weeks')
    const days = all(win, '.chart-dates > span')
    assert.equal(days.length, weeks)
    assert.equal(query(win, '.chart-dates').parentElement, query(win, '.offline-chart'))
    assert.equal(query(win, '.chart-dates').style.getPropertyValue('--week-count'), String(weeks))
    for (const point of all(win, '.chart-point')) {
      const name = point.getAttribute('aria-label').split(', ')[0]
      const index = days.findIndex(day => text(day) === name)
      assert.ok(index >= 0)
      assert.ok(Math.abs(parseFloat(point.style.left) - (index + .5) * 100 / weeks) < 0.0001)
    }
    const high = all(win, '.chart-point').find(point => parseFloat(point.style.top) <= 28)
    assert.ok(high)
    high.focus()
    const tooltip = await waitFor(() => query(win, '.chart-tip'), 'focused chart tooltip')
    assert.equal(tooltip.parentElement, query(win, '.chart-body'))
    assert.equal(tooltip.dataset.below, 'true')
    assert.equal(tooltip.style.getPropertyValue('--point-x'), high.style.left)
    high.blur()
    await waitFor(() => !query(win, '.chart-tip'), 'tooltip removed on blur')
  }
  const snapshot = db()
  snapshot.attendance = []
  values.set(key, JSON.stringify(snapshot))
  const low = open('/faculty/analytics', 'faculty-1')
  await heading(low, 'Attendance analytics')
  await press(low, '.chart-point')
  query(low, '.chart-point').focus()
  const marker = await waitFor(() => query(low, '.chart-tip'), '0% chart tooltip')
  assert.equal(marker.dataset.below, 'false')
  assert.match(marker.textContent, /0%/)
  const cssPath = html.match(/href="(\/assets\/[^"]+\.css)"/)[1]
  const css = fs.readFileSync(path.join(dist, cssPath), 'utf8')
  const postcss = require('../node_modules/postcss')
  const parsed = postcss.parse(css)
  const property = (selector, key) => parsed.nodes.find(node => node.selector === selector)
    ?.nodes.find(node => node.prop === key)?.value
  assert.equal(property('.offline-chart', 'grid-template-rows'), 'minmax(0, 1fr) auto')
  assert.equal(property('.chart-body > svg', 'position'), 'absolute')
  assert.equal(property('.chart-dates', 'grid-template-columns'), 'repeat(var(--week-count), minmax(0, 1fr))')
  assert.equal(property('.chart-dates span', 'overflow-wrap'), 'anywhere')
  assert.equal(property('.chart-dates', 'position'), undefined)
  assert.match(property('.chart-tip', 'left'), /^clamp\(/)
  assert.deepEqual(errors, [])
  console.log('4-, 6-, and 8-week analytics: date rows, point/label alignment, bounded tooltip styles and keyboard behavior verified.')
}
main().catch(error => { console.error(error); process.exitCode = 1 }).finally(() => windows.forEach(win => win.close()))
