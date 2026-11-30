import assert from 'node:assert/strict'
import { beforeEach, test } from 'node:test'
import { attendanceService } from '../src/services/attendanceService.js'
import { authService } from '../src/services/authService.js'
import { courseService } from '../src/services/courseService.js'
import { reportService, serializeCsv } from '../src/services/reportService.js'
import { sessionService } from '../src/services/sessionService.js'
import { userService } from '../src/services/userService.js'
import { loadWorkspace } from '../src/services/workspaceService.js'
import { attendanceView } from '../src/utils/attendance.js'

function memoryStorage() {
  const values = new Map()
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: key => values.delete(key),
  }
}

beforeEach(() => {
  const events = new EventTarget()
  let queue = Promise.resolve()
  const locks = {
    request(_name, callback) {
      const result = queue.then(callback)
      queue = result.catch(() => {})
      return result
    },
  }
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { locks } })
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: memoryStorage() })
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: memoryStorage() })
  Object.assign(globalThis, {
    dispatchEvent: events.dispatchEvent.bind(events),
    addEventListener: events.addEventListener.bind(events),
    removeEventListener: events.removeEventListener.bind(events),
  })
})

async function signIn(role) {
  const option = (await authService.demoOptions()).find(row => row.role === role)
  return authService.login(option)
}

test('demo sign-in works for each role and rejects invalid credentials', async () => {
  for (const role of ['student', 'faculty', 'admin']) {
    assert.equal((await signIn(role)).role, role)
    assert.equal((await authService.currentUser()).role, role)
  }
  await assert.rejects(authService.login({ email: 'student@demo.com', password: 'incorrect' }), /check your email/i)
  await authService.logout()
  assert.equal(await authService.currentUser(), null)
})

test('QR check-in respects expiry, renews the code and records attendance once', async context => {
  const student = await signIn('student')
  const faculty = await signIn('faculty')
  const now = Date.now()
  const clock = context.mock.method(Date, 'now', () => now)
  const session = await sessionService.start(faculty, { courseId: 'cloud', title: 'Virtualization' })
  assert.match(session.token, /^RC-[A-Z2-9]{5}-[A-Z2-9]{5}$/)
  assert.equal(Date.parse(session.expiresAt) - now, 60_000)
  await assert.rejects(sessionService.start(faculty, { courseId: 'cloud', title: 'Another lecture' }), /existing/i)
  assert.equal((await attendanceService.preview(student, session.token)).courseCode, 'UCS531')
  assert.ok(!(await sessionService.list(student)).some(row => 'token' in row || 'studentIds' in row))

  clock.mock.mockImplementation(() => now + 60_000)
  await assert.rejects(attendanceService.confirm(student, { code: session.token, method: 'manual' }), /expired/i)
  const renewed = await sessionService.renew(faculty, session.id)
  assert.notEqual(renewed.token, session.token)

  const submissions = await Promise.allSettled([
    attendanceService.confirm(student, { code: renewed.token.toLowerCase(), method: 'manual' }),
    attendanceService.confirm(student, { code: renewed.token, method: 'qr' }),
  ])
  assert.equal(submissions.filter(row => row.status === 'fulfilled').length, 1)
  assert.match(submissions.find(row => row.status === 'rejected').reason.message, /already recorded/i)
  await sessionService.end(faculty, session.id)
  await assert.rejects(sessionService.renew(faculty, session.id), /ended/i)

  const teacherView = attendanceView(await loadWorkspace(faculty))
  const closed = teacherView.sessionRows.find(row => row.id === session.id)
  assert.equal(closed.present, 1)
  assert.equal(teacherView.sessionRoster(closed).filter(row => row.status === 'Present').length, 1)
  assert.equal(teacherView.sessionRoster(closed).filter(row => row.status === 'Absent').length, closed.total - 1)
  const studentView = attendanceView(await loadWorkspace(student))
  assert.equal(studentView.studentHistory(student.id).find(row => row.id === session.id).status, 'Present')
})

test('management additions persist and keep course and account access scoped', async () => {
  const admin = await signIn('admin')
  const faculty = await signIn('faculty')
  const student = await userService.save(admin, {
    role: 'student', name: 'Test Student', email: 'test@example.edu', reference: 'TEST-1',
    department: 'Computer Engineering', password: 'testing123',
  })
  const course = await courseService.save(admin, {
    code: 'TST001', section: 'TEST-A', title: 'Systems Lab', facultyId: faculty.id,
    department: 'Computer Science', term: 'Odd semester',
  })
  const enrollment = await courseService.enroll(faculty, { courseId: course.id, studentId: student.id })
  await assert.rejects(courseService.enroll(faculty, { courseId: course.id, studentId: student.id }), /already enrolled/i)
  await assert.rejects(courseService.setActive(faculty, 'math', false), /do not manage/i)
  await assert.rejects(userService.setActive(admin, admin.id, false), /own account/i)
  assert.deepEqual((await courseService.list(student)).map(row => row.id), [course.id])

  const session = await sessionService.start(faculty, { courseId: course.id, title: 'Lab 1' })
  await courseService.removeEnrollment(admin, enrollment.id)
  assert.equal((await attendanceService.preview(student, session.token)).sessionId, session.id)
  await assert.rejects(courseService.setActive(admin, course.id, false), /open attendance/i)
  await sessionService.end(faculty, session.id)
  assert.equal((await courseService.setActive(admin, course.id, false)).active, false)
  assert.equal((await sessionService.list(student)).length, 1)
  await userService.setActive(admin, student.id, false)
  await assert.rejects(authService.login({ email: student.email, password: 'testing123' }), /check your email/i)
})

test('the local password reset code changes the password once', async () => {
  const email = 'student@demo.com'
  const { demoCode } = await authService.requestPasswordReset(email)
  await assert.rejects(authService.resetPassword({ email, code: 'incorrect', password: 'changed123' }), /invalid/i)
  await authService.resetPassword({ email, code: demoCode, password: 'changed123' })
  await assert.rejects(signIn('student'), /check your email/i)
  assert.equal((await authService.login({ email, password: 'changed123' })).role, 'student')
  await assert.rejects(authService.resetPassword({ email, code: demoCode, password: 'changed456' }), /invalid/i)
})

test('CSV quotes commas and quotes and neutralizes spreadsheet formulas', () => {
  assert.equal(serializeCsv([['UCS531', 'Lecture, "Cloud"', '=2+3'], ['Next line', '100%', '']]),
    '"UCS531","Lecture, ""Cloud""","\'=2+3"\r\n"Next line","100%",""')
  assert.equal(typeof reportService.sessionRoster, 'function')
})
