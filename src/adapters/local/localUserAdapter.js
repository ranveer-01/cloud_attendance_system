import { readWorkspace, updateWorkspace } from './localStore.js'
import { requireActor, required, validEmail, validPassword, visibleCourses } from './access.js'

function identity(workspace, input, id) {
  const email = validEmail(input.email)
  if (workspace.users.some(user => user.email === email && user.id !== id)) {
    throw new Error('An account already uses this email address.')
  }
  return {
    name: required(input.name, 'Name'),
    department: required(input.department, 'Department or programme'),
    email,
  }
}

export const localUserAdapter = {
  async list(actor, { role } = {}) {
    const workspace = readWorkspace()
    const account = requireActor(workspace, actor)
    const courses = visibleCourses(workspace, actor)
    const facultyIds = new Set(courses.map(course => course.facultyId))
    const users = workspace.users.filter(user =>
      account.role === 'admin' || user.id === account.id || facultyIds.has(user.id) ||
      (account.role === 'faculty' && user.role === 'student'))
    return role ? users.filter(user => user.role === role) : users
  },
  async save(actor, input) {
    return updateWorkspace(workspace => {
      requireActor(workspace, actor, ['admin'])
      const current = input.id && workspace.users.find(user => user.id === input.id)
      if (input.id && !current) throw new Error('This account could not be found.')
      const role = current?.role ?? input.role
      if (!['student', 'faculty', 'admin'].includes(role)) throw new Error('Select an account role.')
      const reference = required(input.reference, 'Roll number or staff ID')
      if (workspace.users.some(user => user.reference.toLowerCase() === reference.toLowerCase() && user.id !== input.id)) {
        throw new Error('This roll number or staff ID is already assigned.')
      }
      const user = {
        id: current?.id ?? crypto.randomUUID(),
        ...identity(workspace, input, input.id), role, reference, active: current?.active ?? true,
      }
      if (input.password || !current) workspace.passwords[user.id] = validPassword(input.password)
      if (current) Object.assign(current, user)
      else workspace.users.push(user)
      return user
    })
  },
  async setActive(actor, id, active) {
    return updateWorkspace(workspace => {
      const account = requireActor(workspace, actor, ['admin'])
      const user = workspace.users.find(row => row.id === id)
      if (!user) throw new Error('This account could not be found.')
      if (user.id === account.id && !active) throw new Error('Your own account cannot be deactivated.')
      user.active = active
      if (!active && user.role === 'faculty') {
        const now = new Date().toISOString()
        workspace.sessions.filter(session => session.facultyId === id && !session.endedAt)
          .forEach(session => { session.endedAt = now; session.token = null })
      }
      return user
    })
  },
  async updateProfile(actor, input) {
    return updateWorkspace(workspace => {
      const user = requireActor(workspace, actor)
      Object.assign(user, identity(workspace, input, user.id))
      if (input.password) workspace.passwords[user.id] = validPassword(input.password)
      return user
    })
  },
}
