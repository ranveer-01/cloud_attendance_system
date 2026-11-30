import { supabase } from '../../config/supabaseClient.js'
import {
  fetchWorkspace, mapUser, requireActor, required, unwrap, validEmail, validPassword, visibleCourses,
} from './supabaseHelpers.js'

function validateIdentity(users, input, id) {
  const email = validEmail(input.email)
  if (users.some(user => user.email === email && user.id !== id)) {
    throw new Error('An account already uses this email address.')
  }
  return {
    name: required(input.name, 'Name'),
    department: required(input.department, 'Department or programme'),
    email,
  }
}

export const supabaseUserAdapter = {
  async list(actor, { role } = {}) {
    const workspace = await fetchWorkspace()
    const account = requireActor(workspace, actor)
    const courses = visibleCourses(workspace, actor)
    const facultyIds = new Set(courses.map(course => course.facultyId))
    const users = workspace.users.filter(user =>
      account.role === 'admin' || user.id === account.id || facultyIds.has(user.id) ||
      (account.role === 'faculty' && user.role === 'student'))
    return role ? users.filter(user => user.role === role) : users
  },
  async save(actor, input) {
    const workspace = await fetchWorkspace()
    requireActor(workspace, actor, ['admin'])
    const current = input.id && workspace.users.find(user => user.id === input.id)
    if (input.id && !current) throw new Error('This account could not be found.')
    const role = current?.role ?? input.role
    if (!['student', 'faculty', 'admin'].includes(role)) throw new Error('Select an account role.')
    const reference = required(input.reference, 'Roll number or staff ID')
    if (workspace.users.some(user => user.reference.toLowerCase() === reference.toLowerCase() && user.id !== input.id)) {
      throw new Error('This roll number or staff ID is already assigned.')
    }
    const base = validateIdentity(workspace.users, input, input.id)
    const payload = {
      id: current?.id ?? crypto.randomUUID(),
      ...base,
      role,
      reference,
      active: current?.active ?? true,
    }
    if (input.password || !current) payload.password = validPassword(input.password)

    const saved = current
      ? unwrap(await supabase.from('users').update(payload).eq('id', current.id).select().single())
      : unwrap(await supabase.from('users').insert(payload).select().single())
    return mapUser(saved)
  },
  async setActive(actor, id, active) {
    const workspace = await fetchWorkspace()
    const account = requireActor(workspace, actor, ['admin'])
    const user = workspace.users.find(row => row.id === id)
    if (!user) throw new Error('This account could not be found.')
    if (user.id === account.id && !active) throw new Error('Your own account cannot be deactivated.')

    const updated = unwrap(await supabase.from('users').update({ active }).eq('id', id).select().single())
    if (!active && user.role === 'faculty') {
      const now = new Date().toISOString()
      await supabase.from('sessions').update({ ended_at: now, token: null }).eq('faculty_id', id).is('ended_at', null)
    }
    return mapUser(updated)
  },
  async updateProfile(actor, input) {
    const workspace = await fetchWorkspace()
    const user = requireActor(workspace, actor)
    const updates = validateIdentity(workspace.users, input, user.id)
    if (input.password) updates.password = validPassword(input.password)
    const updated = unwrap(await supabase.from('users').update(updates).eq('id', user.id).select().single())
    return mapUser(updated)
  },
}

