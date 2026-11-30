export function requireActor(workspace, actor, roles = ['admin', 'faculty', 'student']) {
  const account = workspace.users.find(user => user.id === actor?.id && user.active)
  if (!account || !roles.includes(account.role)) throw new Error('You do not have access to this action.')
  return account
}

export function courseFor(workspace, id) {
  const course = workspace.courses.find(row => row.id === id)
  if (!course) throw new Error('This course could not be found.')
  return course
}

export function requireCourseManager(workspace, actor, id) {
  const account = requireActor(workspace, actor, ['admin', 'faculty'])
  const course = courseFor(workspace, id)
  if (account.role !== 'admin' && course.facultyId !== account.id) {
    throw new Error('You do not manage this course.')
  }
  return course
}

export function visibleCourses(workspace, actor) {
  const account = requireActor(workspace, actor)
  if (account.role === 'admin') return workspace.courses
  if (account.role === 'faculty') return workspace.courses.filter(course => course.facultyId === account.id)
  const courseIds = new Set(workspace.enrollments
    .filter(row => row.studentId === account.id).map(row => row.courseId))
  return workspace.courses.filter(course => courseIds.has(course.id))
}

export function required(value, label) {
  const normalized = String(value ?? '').trim()
  if (!normalized) throw new Error(`${label} is required.`)
  return normalized
}

export function validEmail(value) {
  const email = required(value, 'Email address').toLowerCase()
  if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error('Enter a valid email address.')
  return email
}

export function validPassword(value) {
  if (typeof value !== 'string' || value.length < 8) {
    throw new Error('Use a password with at least 8 characters.')
  }
  return value
}
