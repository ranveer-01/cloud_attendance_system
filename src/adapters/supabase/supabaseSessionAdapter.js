import { appConfig } from '../../config/appConfig.js'
import { supabase } from '../../config/supabaseClient.js'
import {
  fetchWorkspace, mapSession, requireActor, requireCourseManager, required, unwrap, visibleCourses,
} from './supabaseHelpers.js'

const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'

function generateCode(existingSessions) {
  let token
  do {
    const pieces = crypto.getRandomValues(new Uint8Array(10))
    const code = Array.from(pieces, byte => alphabet[byte % alphabet.length]).join('')
    token = `RC-${code.slice(0, 5)}-${code.slice(5)}`
  } while (existingSessions.some(row => row.token === token))
  return {
    token,
    expiresAt: new Date(Date.now() + appConfig.qrDurationSeconds * 1000).toISOString(),
  }
}

export const supabaseSessionAdapter = {
  async list(actor) {
    const workspace = await fetchWorkspace()
    const user = requireActor(workspace, actor)
    const ids = new Set(visibleCourses(workspace, actor).map(course => course.id))
    const sessions = workspace.sessions.filter(session =>
      ids.has(session.courseId) && (user.role !== 'student' || session.studentIds.includes(user.id)))
    return user.role === 'student' ? sessions.map(({ token, studentIds, ...session }) => session) : sessions
  },
  async start(actor, { courseId, title }) {
    const workspace = await fetchWorkspace()
    const user = requireActor(workspace, actor, ['faculty'])
    const course = requireCourseManager(workspace, actor, courseId)
    if (!course.active) throw new Error('Restore this course before starting attendance.')
    if (workspace.sessions.some(row => row.facultyId === user.id && !row.endedAt)) {
      throw new Error('End your existing attendance session first.')
    }
    const activeStudents = new Set(workspace.users.filter(row => row.role === 'student' && row.active).map(row => row.id))
    const studentIds = workspace.enrollments
      .filter(row => row.courseId === courseId && row.active && activeStudents.has(row.studentId))
      .map(row => row.studentId)
    if (!studentIds.length) throw new Error('Enroll at least one active student before starting attendance.')

    const { token, expiresAt } = generateCode(workspace.sessions)
    const payload = {
      id: crypto.randomUUID(),
      faculty_id: user.id,
      course_id: courseId,
      title: required(title, 'Session title'),
      started_at: new Date().toISOString(),
      ended_at: null,
      expires_at: expiresAt,
      token,
      student_ids: studentIds,
    }
    const created = unwrap(await supabase.from('sessions').insert(payload).select().single())
    return mapSession(created)
  },
  async renew(actor, id) {
    const workspace = await fetchWorkspace()
    const user = requireActor(workspace, actor, ['faculty'])
    const session = workspace.sessions.find(row => row.id === id && row.facultyId === user.id)
    if (!session) throw new Error('This session could not be found.')
    if (session.endedAt) throw new Error('This session has ended.')

    const { token, expiresAt } = generateCode(workspace.sessions)
    const updated = unwrap(await supabase.from('sessions').update({ token, expires_at: expiresAt }).eq('id', id).select().single())
    return mapSession(updated)
  },
  async end(actor, id) {
    const workspace = await fetchWorkspace()
    const user = requireActor(workspace, actor, ['faculty'])
    const session = workspace.sessions.find(row => row.id === id && row.facultyId === user.id)
    if (!session) throw new Error('This session could not be found.')

    const endedAt = session.endedAt ?? new Date().toISOString()
    const updated = unwrap(await supabase.from('sessions').update({ ended_at: endedAt, token: null }).eq('id', id).select().single())
    return mapSession(updated)
  },
}