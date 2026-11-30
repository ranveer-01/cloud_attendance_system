import { supabase } from '../../config/supabaseClient.js'
import { fetchWorkspace, mapAttendance, requireActor, unwrap, visibleCourses } from './supabaseHelpers.js'

function validateCheckIn(workspace, actor, rawCode) {
  const student = requireActor(workspace, actor, ['student'])
  const code = String(rawCode ?? '').trim().toUpperCase()
  if (!/^RC-[A-Z2-9]{5}-[A-Z2-9]{5}$/.test(code)) {
    throw new Error('Enter a session code in the format RC-XXXXX-XXXXX.')
  }
  const session = workspace.sessions.find(row => row.token === code)
  if (!session || session.endedAt || Date.parse(session.expiresAt) <= Date.now()) {
    throw new Error('This code has expired or is no longer active. Ask your instructor for the current code.')
  }
  if (!session.studentIds.includes(student.id)) throw new Error('You are not on the roster for this session.')
  const alreadyMarked = workspace.attendance.some(row => row.sessionId === session.id && row.studentId === student.id)
  if (alreadyMarked) throw new Error('Your attendance is already recorded for this session.')
  const course = workspace.courses.find(row => row.id === session.courseId)
  return { student, session, course }
}

export const supabaseAttendanceAdapter = {
  async list(actor) {
    const workspace = await fetchWorkspace()
    const user = requireActor(workspace, actor)
    const ids = new Set(visibleCourses(workspace, actor).map(course => course.id))
    const sessions = new Set(workspace.sessions.filter(row => ids.has(row.courseId)).map(row => row.id))
    return workspace.attendance.filter(row =>
      sessions.has(row.sessionId) && (user.role !== 'student' || row.studentId === user.id))
  },
  async preview(actor, code) {
    const { session, course } = validateCheckIn(await fetchWorkspace(), actor, code)
    return {
      sessionId: session.id,
      title: session.title,
      course: course.title,
      courseCode: course.code,
      startedAt: session.startedAt,
      expiresAt: session.expiresAt,
    }
  },
  async confirm(actor, { code, method }) {
    const { student, session } = validateCheckIn(await fetchWorkspace(), actor, code)
    const payload = {
      id: `${session.id}-${student.id}`,
      session_id: session.id,
      student_id: student.id,
      marked_at: new Date().toISOString(),
      method: method === 'qr' ? 'qr' : 'manual',
    }
    const created = unwrap(await supabase.from('attendance').insert(payload).select().single())
    return mapAttendance(created)
  },
}