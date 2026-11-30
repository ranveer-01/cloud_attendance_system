import { appConfig } from '../../config/appConfig.js'
import { readWorkspace, updateWorkspace } from './localStore.js'
import { requireActor, requireCourseManager, required, visibleCourses } from './access.js'

const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'

function issueCode(workspace, session) {
  let token
  do {
    const pieces = crypto.getRandomValues(new Uint8Array(10))
    const code = Array.from(pieces, byte => alphabet[byte % alphabet.length]).join('')
    token = `RC-${code.slice(0, 5)}-${code.slice(5)}`
  } while (workspace.sessions.some(row => row.token === token))
  session.token = token
  session.expiresAt = new Date(Date.now() + appConfig.qrDurationSeconds * 1000).toISOString()
  return session
}

function managedSession(workspace, actor, id) {
  const user = requireActor(workspace, actor, ['faculty'])
  const session = workspace.sessions.find(row => row.id === id && row.facultyId === user.id)
  if (!session) throw new Error('This session could not be found.')
  return session
}

export const localSessionAdapter = {
  async list(actor) {
    const workspace = readWorkspace()
    const user = requireActor(workspace, actor)
    const ids = new Set(visibleCourses(workspace, actor).map(course => course.id))
    const sessions = workspace.sessions.filter(session =>
      ids.has(session.courseId) && (user.role !== 'student' || session.studentIds.includes(user.id)))
    return user.role === 'student' ? sessions.map(({ token, studentIds, ...session }) => session) : sessions
  },
  async start(actor, { courseId, title }) {
    return updateWorkspace(workspace => {
      const user = requireActor(workspace, actor, ['faculty'])
      const course = requireCourseManager(workspace, actor, courseId)
      if (!course.active) throw new Error('Restore this course before starting attendance.')
      if (workspace.sessions.some(row => row.facultyId === user.id && !row.endedAt)) {
        throw new Error('End your existing attendance session first.')
      }
      const activeStudents = new Set(workspace.users.filter(row => row.role === 'student' && row.active)
        .map(row => row.id))
      const studentIds = workspace.enrollments.filter(row =>
        row.courseId === courseId && row.active && activeStudents.has(row.studentId)).map(row => row.studentId)
      if (!studentIds.length) throw new Error('Enroll at least one active student before starting attendance.')
      const session = {
        id: crypto.randomUUID(), facultyId: user.id, courseId,
        title: required(title, 'Session title'), startedAt: new Date().toISOString(), endedAt: null, studentIds,
      }
      issueCode(workspace, session)
      workspace.sessions.push(session)
      return session
    })
  },
  async renew(actor, id) {
    return updateWorkspace(workspace => {
      const session = managedSession(workspace, actor, id)
      if (session.endedAt) throw new Error('This session has ended.')
      return issueCode(workspace, session)
    })
  },
  async end(actor, id) {
    return updateWorkspace(workspace => {
      const session = managedSession(workspace, actor, id)
      session.endedAt ??= new Date().toISOString()
      session.token = null
      return session
    })
  },
}
