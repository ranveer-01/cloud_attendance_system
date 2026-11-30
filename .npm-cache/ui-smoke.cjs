const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { JSDOM, VirtualConsole } = require('./test-dom/node_modules/jsdom')
const crypto = require('node:crypto')
const jsFile = fs.readdirSync('dist/assets').find(file => file.endsWith('.js'))
const bundle = fs.readFileSync(path.join('dist/assets', jsFile), 'utf8')
const values = new Map()
const windows = []
const errors = []
const downloads = []
let qrPixels = 0
let timeOffset = 0

function open(route) {
  const console = new VirtualConsole()
  console.on('jsdomError', error => errors.push(error.message))
  console.on('error', (...args) => errors.push(args.join(' ')))
  console.on('warn', (...args) => errors.push(args.join(' ')))
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
    url: 'http://localhost:5173' + route, runScripts: 'outside-only', pretendToBeVisual: true,
    virtualConsole: console,
  })
  const win = dom.window
  windows.push(win)
  const now = win.Date.now.bind(win.Date)
  win.Date.now = () => now() + timeOffset
  Object.defineProperty(win, 'localStorage', { value: {
    getItem: key => values.get(key) ?? null,
    setItem(key, value) {
      values.set(key, value)
      for (const other of windows.filter(candidate => candidate !== win)) {
        other.dispatchEvent(new other.StorageEvent('storage', { key, newValue: value }))
      }
    },
  } })
  Object.defineProperty(win, 'crypto', { value: crypto.webcrypto })
  win.scrollTo = () => {}
  win.HTMLCanvasElement.prototype.getContext = () => ({
    set fillStyle(value) { this.color = value },
    fillRect() { if (this.color === '#172b4d') qrPixels++ },
  })
  win.URL.createObjectURL = () => 'blob:download'
  win.URL.revokeObjectURL = () => {}
  const anchorClick = win.HTMLAnchorElement.prototype.click
  win.HTMLAnchorElement.prototype.click = function () {
    if (this.hasAttribute('download')) downloads.push(this.download)
    else anchorClick.call(this)
  }
  const dialogPrototype = Object.getPrototypeOf(win.document.createElement('dialog'))
  dialogPrototype.showModal = function () { this.setAttribute('open', '') }
  dialogPrototype.close = function () { this.removeAttribute('open') }
  win.eval(bundle)
  return win
}

async function waitFor(check, label) {
  for (let attempt = 0; attempt < 120; attempt++) {
    const result = check()
    if (result) return result
    await new Promise(resolve => setTimeout(resolve, 12))
  }
  throw new Error('Timed out: ' + label + '\n' + errors.join('\n') + '\n' + windows.map(win => win.document.querySelector('h1')?.textContent).join(', '))
}

const normalize = text => text.replace(/\s+/g, ' ').trim()
const byText = (win, selector, text) => [...win.document.querySelectorAll(selector)]
  .find(element => normalize(element.textContent) === text)
const content = win => normalize(win.document.body.textContent)
const heading = (win, expected) => waitFor(() => byText(win, 'h1', expected), expected)
const click = (win, text, selector = 'button') => waitFor(() => byText(win, selector, text), text).then(element => element.click())

function input(win, selector, value) {
  const element = win.document.querySelector(selector)
  assert.ok(element, selector)
  const prototype = element.tagName === 'SELECT' ? win.HTMLSelectElement.prototype : win.HTMLInputElement.prototype
  Object.getOwnPropertyDescriptor(prototype, 'value').set.call(element, value)
  element.dispatchEvent(new win.Event(element.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }))
}

function route(win, target) {
  win.history.pushState({}, '', target)
  win.dispatchEvent(new win.PopStateEvent('popstate', { state: {} }))
}

async function signIn(role, expected) {
  const win = open('/login?role=' + role)
  await heading(win, 'Sign in to Rollcall')
  await waitFor(() => win.document.querySelector('input[type=email]')?.value, role + ' preset credentials')
  await click(win, 'Sign in')
  await heading(win, expected)
  return win
}

async function main() {
  const landing = open('/')
  await heading(landing, 'University attendance, in sync.')
  await click(landing, 'Student')
  await waitFor(() => landing.document.querySelector('.preview-main h2')?.textContent === 'Class check-in', 'student preview')
  assert.ok(qrPixels > 50)
  route(landing, '/forgot-password')
  await heading(landing, 'Reset your password')
  input(landing, 'input[type=email]', 'student@demo.com')
  await click(landing, 'Request reset code')
  await waitFor(() => content(landing).includes('No email is sent'), 'local password reset')

  const teacher = await signIn('faculty', 'Welcome, Dr. Kapoor')
  for (const [url, expected] of [
    ['/faculty/courses', 'My courses'], ['/faculty/courses/cloud', 'Cloud Computing'],
    ['/faculty/students', 'Students'], ['/faculty/records', 'Attendance records'],
    ['/faculty/records/cloud-session-10', 'Lecture 10'], ['/faculty/analytics', 'Attendance analytics'],
    ['/faculty/profile', 'My profile'],
  ]) {
    route(teacher, url)
    await heading(teacher, expected)
  }

  route(teacher, '/faculty/records')
  await heading(teacher, 'Attendance records')
  input(teacher, 'input[type=search]', 'Cloud Computing')
  await waitFor(() => teacher.document.querySelectorAll('tbody tr').length === 10, 'records filtered to Cloud Computing')
  await click(teacher, 'Export CSV')
  assert.equal(downloads.at(-1), 'rollcall-attendance-sessions.csv')

  const student = await signIn('student', 'Hi, Ranveer')
  assert.match(content(student), /Operating Systems \(60%\)/)
  for (const [url, expected] of [
    ['/student/courses', 'My courses'], ['/student/history', 'Attendance history'],
    ['/student/history/cloud-session-10', 'Lecture 10'], ['/student/profile', 'My profile'],
    ['/student/scanner', 'Scan QR code'],
  ]) {
    route(student, url)
    await heading(student, expected)
  }
  await click(student, 'Enable camera')
  await waitFor(() => content(student).includes('Camera scanning is unavailable'), 'camera fallback displayed')

  route(teacher, '/faculty/sessions/new')
  await heading(teacher, 'Start attendance')
  input(teacher, 'select', 'cloud')
  input(teacher, 'input[placeholder]', 'Browser workflow')
  await click(teacher, 'Start attendance', 'button[type=submit]')
  await heading(teacher, 'Browser workflow')
  const token = () => teacher.document.querySelector('.session-token code')?.textContent
  const original = await waitFor(token, 'generated code')
  assert.match(original, /^RC-[A-Z2-9]{5}-[A-Z2-9]{5}$/)
  timeOffset = 62_000
  await waitFor(() => content(teacher).includes('QR code expired'), 'display countdown expiration')
  await click(teacher, 'Generate new QR code')
  const renewed = await waitFor(() => token() && token() !== original && token(), 'new QR token')
  input(student, 'input[placeholder="RC-XXXXX-XXXXX"]', renewed)
  await click(student, 'Check session code')
  await waitFor(() => content(student).includes('Confirm attendance'), 'QR preview rendered')
  await click(student, 'Confirm attendance')
  await waitFor(() => content(student).includes('Attendance recorded'), 'check-in confirmation')
  await waitFor(() => teacher.document.querySelector('.checkin-count strong')?.textContent === '1', 'faculty counts updated across tabs')
  await click(student, 'View attendance record', 'a')
  await heading(student, 'Browser workflow')
  await click(teacher, 'End session')
  await click(teacher, 'End session', 'dialog button')
  await waitFor(() => content(teacher).includes('Session completed'), 'session finalized')
  route(teacher, '/faculty/sessions/new')
  await heading(teacher, 'Start attendance')
  input(teacher, 'select', 'cloud')
  input(teacher, 'input[placeholder]', 'Camera workflow')
  await click(teacher, 'Start attendance', 'button[type=submit]')
  await heading(teacher, 'Camera workflow')
  const cameraToken = await waitFor(token, 'session code for camera test')
  route(student, '/student/scanner')
  await heading(student, 'Scan QR code')
  let videoStopped = false
  Object.defineProperty(student.navigator, 'mediaDevices', { value: {
    getUserMedia: async () => ({ getTracks: () => [{ stop() { videoStopped = true } }] }),
  } })
  student.HTMLMediaElement.prototype.play = async () => {}
  student.BarcodeDetector = class BarcodeDetector {
    static async getSupportedFormats() { return ['qr_code'] }
    async detect() { return [{ rawValue: cameraToken }] }
  }
  await click(student, 'Enable camera')
  await waitFor(() => videoStopped && content(student).includes('Confirm attendance'), 'camera scanned and stream released')
  await click(student, 'Confirm attendance')
  await waitFor(() => content(student).includes('Attendance recorded'), 'camera check-in confirmed')
  const database = JSON.parse(values.get('rollcall.workspace.v1'))
  const cameraSession = database.sessions.find(session => session.title === 'Camera workflow')
  assert.equal(database.attendance.find(row => row.sessionId === cameraSession.id).method, 'qr')
  route(student, '/faculty/records')
  await heading(student, 'Hi, Ranveer')

  const admin = await signIn('admin', 'Administration')
  for (const [url, expected] of [
    ['/admin/students', 'Manage students'], ['/admin/faculty', 'Manage faculty'],
    ['/admin/accounts', 'User accounts'], ['/admin/courses', 'Manage courses'],
    ['/admin/enrollments', 'Manage enrollments'], ['/admin/system', 'System overview'],
    ['/admin/profile', 'My profile'],
  ]) {
    route(admin, url)
    await heading(admin, expected)
  }
  route(admin, '/admin/students')
  await heading(admin, 'Manage students')
  await click(admin, 'Add student')
  await waitFor(() => admin.document.querySelector('dialog[open]'), 'account dialog opened')
  for (const [name, value] of [
    ['name', 'UI Test Student'], ['email', 'test-ui@example.edu'], ['reference', 'UI-001'],
    ['department', 'Computer Engineering'], ['password', 'password123'],
  ]) input(admin, 'dialog input[name=' + name + ']', value)
  await click(admin, 'Save account')
  await waitFor(() => content(admin).includes('UI Test Student'), 'new student account visible')
  const created = JSON.parse(values.get('rollcall.workspace.v1')).users.find(user => user.email === 'test-ui@example.edu')
  assert.ok(created.active)
  const reload = await signIn('admin', 'Administration')
  route(reload, '/admin/students')
  await waitFor(() => content(reload).includes('UI Test Student'), 'data available after reopening')
  assert.deepEqual(errors, [])
  process.stdout.write('All public, faculty, student, and admin pages rendered. Verified QR expiry and renewal, cross-tab check-in, CSV export, account creation, role guards, and persisted data.\n')
}
main().catch(error => { console.error(error); process.exitCode = 1 }).finally(() => windows.forEach(win => win.close()))
