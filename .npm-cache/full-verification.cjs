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
  const landing = open('/')
  await heading(landing, 'University attendance, in sync.')
  await click(landing, 'Student')
  await waitFor(() => text(query(landing, '.preview-main h2')) === 'Class check-in', 'student landing preview')
  await click(landing, 'Faculty')
  await waitFor(() => text(query(landing, '.preview-main h2')) === 'Attendance session', 'faculty landing preview')
  assert.equal(all(landing, '.workspace-link').length, 3)
  await click(landing, 'Explore the demo', 'a')
  await heading(landing, 'Sign in to Rollcall')
  await click(landing, 'Admin')
  await press(landing, '[aria-label="Show password"]')
  assert.equal(query(landing, 'input[autocomplete="current-password"]').type, 'text')
  await press(landing, '[aria-label="Hide password"]')
  setInput(landing, 'input[type=password]', 'invalid-password')
  await click(landing, 'Sign in')
  await includes(landing, 'Check your email address and password')
  const guarded = open('/faculty/records?check=1')
  await heading(guarded, 'Sign in to Rollcall')
  assert.equal(guarded.location.search, '?role=faculty')
  await waitFor(() => query(guarded, 'input[type=email]')?.value === 'faculty@demo.com', 'guarded account hint')
  await click(guarded, 'Sign in')
  await heading(guarded, 'Attendance records')
  assert.equal(guarded.location.search, '?check=1')
  await press(guarded, '.account-menu summary')
  await click(guarded, 'Sign out')
  await heading(guarded, 'Sign in to Rollcall')
  assert.equal(guarded.sessionStorage.getItem('rollcall.account.v1'), null)
  route(landing, '/missing-page')
  await includes(landing, 'Page not found')

  const teacher = await login('faculty', 'Welcome, Dr. Kapoor')
  const student = await login('student', 'Hi, Ranveer')
  const admin = await login('admin', 'Administration')
  const seed = db()
  const myCourses = seed.courses.filter(course => course.facultyId === 'faculty-1')
  const myCourseIds = new Set(myCourses.map(course => course.id))
  const mySessions = seed.sessions.filter(session => myCourseIds.has(session.courseId))
  const expectedRate = (sessions, attendance) => {
    const ids = new Set(sessions.map(session => session.id))
    const marked = attendance.filter(entry => ids.has(entry.sessionId)).length
    const total = sessions.reduce((sum, session) => sum + session.studentIds.length, 0)
    return Math.round(1000 * marked / total) / 10 + '%'
  }
  assert.equal(numericMetric(teacher, 'Courses'), myCourses.length)
  assert.equal(numericMetric(teacher, 'Enrolled students'), new Set(seed.enrollments.filter(entry => myCourseIds.has(entry.courseId)).map(entry => entry.studentId)).size)
  assert.equal(numericMetric(teacher, 'Sessions conducted'), mySessions.length)
  assert.equal(metric(teacher, 'Average attendance'), expectedRate(mySessions, seed.attendance))
  assert.equal(tbody(teacher).length, 5)
  assert.equal(numericMetric(admin, 'Students'), seed.users.filter(user => user.role === 'student').length)
  assert.equal(numericMetric(admin, 'Faculty'), seed.users.filter(user => user.role === 'faculty').length)
  assert.equal(numericMetric(admin, 'Courses'), seed.courses.length)
  assert.equal(numericMetric(admin, 'Attendance sessions'), seed.sessions.length)
  assert.equal(text(query(admin, '.campus-attendance > div > strong')), expectedRate(seed.sessions, seed.attendance))
  assert.match(content(student), /Operating Systems \(60%\)/)
  assert.equal(text(query(student, '.student-score strong')), '80%')
  assert.equal(all(student, '.student-course-list > a').length, 4)

  await press(student, '[aria-label="Open navigation"]')
  assert.equal(query(student, '.mobile-menu').getAttribute('aria-expanded'), 'true')
  assert.ok(query(student, '.sidebar-open'))
  student.dispatchEvent(new student.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
  await waitFor(() => query(student, '.mobile-menu').getAttribute('aria-expanded') === 'false', 'mobile drawer closes')
  await click(student, 'My courses', '.nav-link')
  await heading(student, 'My courses')
  setInput(student, 'input[type=search]', 'UCS510')
  await waitFor(() => tbody(student).length === 1, 'student course search')
  const courseLink = row(student, 'Operating Systems').querySelector('a')
  courseLink.click()
  await heading(student, 'Attendance history')
  assert.equal(student.location.search, '?course=systems')
  select(student, 'Attendance status', 'Absent')
  await waitFor(() => tbody(student).length === 4, 'student absent sessions filter')
  assert.ok(tbody(student).every(item => text(item.querySelector('.badge')) === 'Absent'))
  setInput(student, 'input[type=search]', 'Lecture 10')
  await waitFor(() => tbody(student).length === 1, 'student history search')
  row(student, 'Lecture 10').querySelector('a').click()
  await heading(student, 'Lecture 10')
  await includes(student, 'No check-in was recorded')
  await go(student, '/student/profile', 'My profile')
  fill(student, { department: 'B.E. Computer Engineering (verified)' }, '.profile-form ')
  await click(student, 'Save changes')
  await waitFor(() => text(query(student, '.profile-identity')).includes('(verified)'), 'profile update')
  const reload = open('/student/profile', 'student-1')
  await heading(reload, 'My profile')
  assert.equal(query(reload, '[name="department"]').value, 'B.E. Computer Engineering (verified)')
  await go(student, '/faculty/records', 'Hi, Ranveer')
  assert.equal(student.location.pathname, '/student')
  console.log('PASS public navigation, role routing, all dashboard totals, mobile drawer, student courses, history, details and profile persistence')

  await go(admin, '/admin/students', 'Manage students')
  await click(admin, 'Add student')
  assert.ok(query(admin, 'dialog[open]'))
  fill(admin, { name: 'Verification Student', email: 'verify.student@example.edu', reference: 'VER-101', department: 'Computer Engineering', password: 'verify12345' }, 'dialog ')
  await click(admin, 'Save account')
  await waitFor(() => row(admin, 'Verification Student'), 'student created in admin table')
  const newStudent = db().users.find(user => user.email === 'verify.student@example.edu')
  await press(admin, '[aria-label="Edit Verification Student"]')
  fill(admin, { department: 'Cloud Engineering' }, 'dialog ')
  await click(admin, 'Save account')
  await waitFor(() => text(row(admin, 'Verification Student')).includes('Cloud Engineering'), 'student profile edited by admin')
  await go(admin, '/admin/faculty', 'Manage faculty')
  await click(admin, 'Add faculty')
  fill(admin, { name: 'Verification Lecturer', email: 'verify.faculty@example.edu', reference: 'VER-FAC', department: 'Computer Science', password: 'verify12345' }, 'dialog ')
  await click(admin, 'Save account')
  await waitFor(() => row(admin, 'Verification Lecturer'), 'faculty created')
  const newFaculty = db().users.find(user => user.email === 'verify.faculty@example.edu')
  const newTeacher = await login('faculty', 'Welcome, Verification', { email: newFaculty.email, password: 'verify12345' })
  assert.equal(numericMetric(newTeacher, 'Courses'), 0)
  await go(admin, '/admin/accounts', 'User accounts')
  select(admin, 'Role', 'faculty')
  setInput(admin, 'input[type=search]', 'VER-FAC')
  await waitFor(() => tbody(admin).length === 1 && row(admin, 'Verification Lecturer'), 'account role and staff ID filtering')
  await press(admin, '[aria-label="Deactivate Verification Lecturer"]')
  await click(admin, 'Deactivate', 'dialog button')
  await waitFor(() => text(row(admin, 'Verification Lecturer')).includes('Inactive'), 'account deactivation')
  await heading(newTeacher, 'Sign in to Rollcall')
  await press(admin, '[aria-label="Activate Verification Lecturer"]')
  await click(admin, 'Activate', 'dialog button')
  await waitFor(() => text(row(admin, 'Verification Lecturer')).includes('Active'), 'account reactivation')

  await go(admin, '/admin/courses', 'Manage courses')
  await click(admin, 'Add course')
  fill(admin, { code: 'VER123', title: 'Verification Lab', section: 'VC1', department: 'Computer Science', term: 'Current', location: 'L-101', facultyId: 'faculty-1' }, 'dialog ')
  await click(admin, 'Save course')
  await waitFor(() => row(admin, 'Verification Lab'), 'admin adds a course')
  const course = db().courses.find(item => item.code === 'VER123')
  setInput(admin, 'input[type=search]', 'VER123')
  await waitFor(() => tbody(admin).length === 1, 'admin course search')
  await click(admin, 'Edit', 'tbody button')
  fill(admin, { location: 'L-102' }, 'dialog ')
  await click(admin, 'Save course')
  await waitFor(() => db().courses.find(item => item.id === course.id).location === 'L-102', 'admin edits course location')
  await click(admin, 'Archive', 'tbody button')
  await click(admin, 'Archive course', 'dialog button')
  await waitFor(() => text(row(admin, 'Verification Lab')).includes('Archived'), 'admin archives course')
  select(admin, 'Course status', 'active')
  await waitFor(() => tbody(admin).length === 0, 'archived course hidden by active filter')
  select(admin, 'Course status', 'archived')
  await click(admin, 'Restore', 'tbody button')
  await click(admin, 'Restore course', 'dialog button')
  await waitFor(() => tbody(admin).length === 0 && db().courses.find(item => item.id === course.id).active, 'restored course leaves archived filter')

  await go(admin, '/admin/enrollments', 'Manage enrollments')
  select(admin, 'Course', course.id)
  await waitFor(() => tbody(admin).length === 0, 'no initial enrollments')
  await click(admin, 'Add enrollment')
  setInput(admin, 'dialog select:nth-of-type(1)', course.id)
  setInput(admin, all(admin, 'dialog select')[1], newStudent.id)
  await click(admin, 'Enroll student', 'dialog button')
  await waitFor(() => row(admin, 'Verification Student'), 'admin enrollment visible')
  setInput(admin, 'input[type=search]', 'VER-101')
  assert.equal(tbody(admin).length, 1)
  await click(admin, 'Remove', 'tbody button')
  await click(admin, 'Remove enrollment', 'dialog button')
  await waitFor(() => tbody(admin).length === 0, 'admin removes enrollment')
  await go(admin, '/admin/profile', 'My profile')
  await go(admin, '/admin/system', 'System overview')
  select(admin, 'Course', 'math')
  select(admin, 'Trend range', '4')
  await includes(admin, 'last 4 weeks')
  assert.equal(numericMetric(admin, 'Completed sessions'), 10)
  assert.equal(all(admin, 'table')[0].querySelectorAll('tbody tr').length, 1)
  assert.equal(all(admin, 'table')[1].querySelectorAll('tbody tr').length, 10)
  assert.ok(query(admin, '.chart-point'))
  await click(admin, 'Back to administration', 'a')
  await heading(admin, 'Administration')
  assert.equal(numericMetric(admin, 'Students'), seed.users.filter(user => user.role === 'student').length + 1)
  assert.equal(numericMetric(admin, 'Faculty'), seed.users.filter(user => user.role === 'faculty').length + 1)
  assert.equal(numericMetric(admin, 'Courses'), seed.courses.length + 1)
  console.log('PASS administrator account, course and enrollment mutations, status filters, live metrics and campus analytics')

  await go(teacher, '/faculty/courses', 'My courses')
  await click(teacher, 'Add course')
  fill(teacher, { code: 'VER456', title: 'Faculty Workshop', section: 'VC2', department: 'Computer Science', term: 'Current' }, 'dialog ')
  await click(teacher, 'Save course')
  await waitFor(() => row(teacher, 'Faculty Workshop'), 'faculty course creation')
  const workshop = db().courses.find(item => item.code === 'VER456')
  await press(teacher, 'a[aria-label="View Faculty Workshop"]')
  await heading(teacher, 'Faculty Workshop')
  await click(teacher, 'Edit course')
  fill(teacher, { location: 'W-44', description: 'Verification of faculty course descriptions.' }, 'dialog ')
  await click(teacher, 'Save course')
  await includes(teacher, 'Verification of faculty course descriptions.')
  await click(teacher, 'Archive course')
  await click(teacher, 'Archive course', 'dialog button')
  await waitFor(() => !db().courses.find(item => item.id === workshop.id).active, 'faculty archives course')
  await click(teacher, 'Restore course')
  await click(teacher, 'Restore course', 'dialog button')
  await waitFor(() => db().courses.find(item => item.id === workshop.id).active, 'faculty restores course')
  await click(teacher, 'Enroll student')
  setInput(teacher, all(teacher, 'dialog select')[1], newStudent.id)
  await click(teacher, 'Enroll student', 'dialog button')
  await waitFor(() => row(teacher, 'Verification Student'), 'faculty adds student to roster')
  await click(teacher, 'Remove', 'tbody button')
  await click(teacher, 'Remove student', 'dialog button')
  await waitFor(() => tbody(teacher).length === 0, 'faculty removes student from roster')
  await go(teacher, '/faculty/students', 'Students')
  select(teacher, 'Course', 'cloud')
  setInput(teacher, 'input[type=search]', 'Harmanjot')
  await waitFor(() => tbody(teacher).length === 1 && row(teacher, 'Harmanjot Singh'), 'faculty student search and course filter')
  await click(teacher, 'Enroll student')
  setInput(teacher, all(teacher, 'dialog select')[1], newStudent.id)
  await click(teacher, 'Enroll student', 'dialog button')
  await waitFor(() => db().enrollments.some(entry => entry.studentId === newStudent.id && entry.courseId === 'cloud' && entry.active), 'faculty adds student from student list')
  await go(teacher, '/faculty/courses/cloud', 'Cloud Computing')
  await click(teacher, 'Sessions 10', '.tabs button')
  await waitFor(() => tbody(teacher).length === 10, 'course session tab')
  await go(teacher, '/faculty/profile', 'My profile')
  assert.ok(query(teacher, '.profile-identity'))
  await go(teacher, '/faculty/records', 'Attendance records')
  select(teacher, 'Course', 'cloud')
  select(teacher, 'Status', 'completed')
  setInput(teacher, 'input[type=search]', 'Lecture 10')
  await waitFor(() => tbody(teacher).length === 1, 'faculty session search and filters')
  const overviewCsv = await csvFrom(teacher, 'Export CSV')
  assert.equal(overviewCsv.name, 'rollcall-attendance-sessions.csv')
  assert.equal(overviewCsv.rows.length, 2)
  assert.match(overviewCsv.rows[1], /^"UCS531","Cloud Computing","Lecture 10".*"Completed"$/)
  row(teacher, 'Lecture 10').querySelector('a').click()
  await heading(teacher, 'Lecture 10')
  select(teacher, 'Check-in status', 'Absent')
  setInput(teacher, 'input[type=search]', 'Ranveer')
  await waitFor(() => tbody(teacher).length === 1 && row(teacher, 'Ranveer Singh'), 'faculty session roster status and search')
  const rosterCsv = await csvFrom(teacher, 'Export roster')
  assert.ok(rosterCsv.name.startsWith('rollcall-UCS531-'))
  assert.equal(rosterCsv.rows.length, 2)
  assert.match(rosterCsv.rows[1], /"Ranveer Singh".*"Absent"/)
  await go(teacher, '/faculty/analytics', 'Attendance analytics')
  select(teacher, 'Course', 'systems')
  select(teacher, 'Trend range', '8')
  await includes(teacher, 'last 8 weeks')
  await press(teacher, 'input[type=checkbox]')
  await waitFor(() => teacher.location.search === '?risk=low', 'under-75 filter')
  await waitFor(() => tbody(teacher).length &&
    tbody(teacher).every(item => Number(text(item.lastElementChild).replace('%', '')) < 75), 'only students below 75% remain')
  assert.equal(text(row(teacher, 'Ranveer Singh').lastElementChild), '60%')
  const studentCsv = await csvFrom(teacher, 'Export CSV')
  assert.equal(studentCsv.name, 'rollcall-student-attendance.csv')
  assert.equal(studentCsv.rows.length, tbody(teacher).length + 1)
  assert.ok(studentCsv.rows.some(line => line.startsWith('"Ranveer Singh"') && line.endsWith('"60%"')))
  const point = query(teacher, '.chart-point')
  assert.ok(point)
  point.focus()
  await waitFor(() => query(teacher, '.chart-tip'), 'keyboard chart tooltip')
  console.log('PASS faculty course and roster management, searches and filters, attendance analytics and all three CSV downloads')

  await go(teacher, '/faculty/sessions/new?course=cloud', 'Start attendance')
  assert.equal(label(teacher, 'Course').value, 'cloud')
  setInput(teacher, 'input[placeholder]', 'Verification Attendance')
  await click(teacher, 'Start attendance', 'button[type=submit]')
  await heading(teacher, 'Verification Attendance')
  const live = db().sessions.find(session => session.title === 'Verification Attendance')
  assert.equal(Date.parse(live.expiresAt) - Date.parse(live.startedAt) >= 60_000, true)
  assert.match(text(query(teacher, '.qr-timer strong')), /^(1:00|0:59)$/)
  const qr = () => query(teacher, '.qr-frame canvas')
  await waitFor(() => qr() && images.has(qr()), 'session QR painted')
  assert.equal(decodeVersionOneQr(qr()), live.token)
  let copied
  Object.defineProperty(teacher.navigator, 'clipboard', { value: { writeText: async value => { copied = value } } })
  await press(teacher, '[aria-label="Copy session code"]')
  await includes(teacher, 'Session code copied.')
  assert.equal(copied, live.token)

  await go(student, '/student/scanner', 'Scan QR code')
  await click(student, 'Enable camera')
  await includes(student, 'Camera scanning is unavailable')
  setInput(student, 'input[placeholder="RC-XXXXX-XXXXX"]', 'bad-code')
  await click(student, 'Check session code')
  await includes(student, 'Enter a session code in the format')
  timeOffset = 62_000
  await includes(teacher, 'QR code expired')
  assert.equal(qr(), null)
  setInput(student, 'input[placeholder="RC-XXXXX-XXXXX"]', live.token)
  await click(student, 'Check session code')
  await includes(student, 'This code has expired')
  await click(teacher, 'Generate new QR code')
  const fresh = await waitFor(() => text(query(teacher, '.session-token code')), 'renewed QR')
  assert.notEqual(live.token, fresh)
  assert.equal(decodeVersionOneQr(qr()), fresh)
  setInput(student, 'input[placeholder="RC-XXXXX-XXXXX"]', fresh.toLowerCase())
  await click(student, 'Check session code')
  await click(student, 'Confirm attendance')
  await includes(student, 'Attendance recorded')
  await waitFor(() => text(query(teacher, '.checkin-count strong')) === '1', 'one new cross-tab check-in')
  await click(student, 'View attendance record', 'a')
  await heading(student, 'Verification Attendance')
  assert.equal(text(query(student, '.detail-status .badge')), 'Present')
  assert.match(content(student), /Check-in methodSession code/)
  await go(student, '/student/scanner', 'Scan QR code')
  setInput(student, 'input[placeholder="RC-XXXXX-XXXXX"]', fresh)
  await click(student, 'Check session code')
  await includes(student, 'Your attendance is already recorded')
  await click(teacher, 'End session')
  await click(teacher, 'End session', 'dialog button')
  await includes(teacher, 'Session completed')
  const missedStudent = await login('student', 'Hi, Verification', { email: newStudent.email, password: 'verify12345' })
  await includes(missedStudent, 'Your overall attendance is below 75%.')
  assert.equal(text(query(missedStudent, '.student-score strong')), '0%')
  assert.equal(text(query(missedStudent, 'tbody .badge')), 'Absent')
  assert.equal(db().attendance.filter(entry => entry.sessionId === live.id).length, 1)

  await go(teacher, '/faculty/sessions/new?course=cloud', 'Start attendance')
  setInput(teacher, 'input[placeholder]', 'Verification Camera')
  await click(teacher, 'Start attendance', 'button[type=submit]')
  await heading(teacher, 'Verification Camera')
  let stopped = false
  const cameraSession = db().sessions.find(session => session.title === 'Verification Camera')
  student.BarcodeDetector = class {
    static async getSupportedFormats() { return ['qr_code'] }
    async detect() { return [{ rawValue: decodeVersionOneQr(qr()) }] }
  }
  student.HTMLMediaElement.prototype.play = async () => {}
  let grant = false
  Object.defineProperty(student.navigator, 'mediaDevices', { value: {
    async getUserMedia() {
      if (!grant) throw new student.DOMException('Permission denied', 'NotAllowedError')
      return { getTracks: () => [{ stop() { stopped = true } }] }
    },
  } })
  await click(student, 'Enable camera')
  await includes(student, 'Camera access was denied')
  grant = true
  await click(student, 'Enable camera')
  await waitFor(() => stopped && byText(student, 'button', 'Confirm attendance'), 'simulated camera decodes actual QR image and camera stream stops')
  await click(student, 'Confirm attendance')
  await includes(student, 'Attendance recorded')
  assert.equal(db().attendance.find(entry => entry.sessionId === cameraSession.id).method, 'qr')
  await click(teacher, 'End session')
  await click(teacher, 'End session', 'dialog button')
  await includes(teacher, 'Session completed')
  await go(teacher, '/faculty', 'Welcome, Dr. Kapoor')
  assert.equal(numericMetric(teacher, 'Sessions conducted'), mySessions.length + 2)
  await go(admin, '/admin', 'Administration')
  assert.equal(numericMetric(admin, 'Attendance sessions'), seed.sessions.length + 2)
  console.log('PASS QR content and error correction, timer, expiry, regeneration, clipboard, camera denied and simulated camera, manual check-in, duplicates, finalization and updated attendance')

  route(landing, '/forgot-password')
  await heading(landing, 'Reset your password')
  setInput(landing, 'input[type=email]', newStudent.email)
  await click(landing, 'Request reset code')
  await includes(landing, 'No email is sent')
  const code = label(landing, 'Reset code', 'input').value
  assert.match(code, /^[0-9a-f-]+$/)
  setInput(landing, label(landing, 'Reset code', 'input'), 'invalid')
  setInput(landing, 'input[type=password]', 'updated1234')
  await click(landing, 'Update password')
  await includes(landing, 'That reset code is invalid or expired')
  setInput(landing, label(landing, 'Reset code', 'input'), code)
  await click(landing, 'Update password')
  await heading(landing, 'Password updated')
  await click(landing, 'Back to sign in', 'a')
  await heading(landing, 'Sign in to Rollcall')
  setInput(landing, 'input[type=email]', newStudent.email)
  setInput(landing, 'input[type=password]', 'verify12345')
  await click(landing, 'Sign in')
  await includes(landing, 'Check your email address and password')
  setInput(landing, 'input[type=password]', 'updated1234')
  await click(landing, 'Sign in')
  await heading(landing, 'Hi, Verification')
  assert.deepEqual(errors, [])
  assert.deepEqual(externalCalls, [])
  console.log('PASS password recovery and new password sign-in, no runtime errors or API requests')
}
main().catch(error => { console.error(error); process.exitCode = 1 }).finally(() => windows.forEach(win => win.close()))
