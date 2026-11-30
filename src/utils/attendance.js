import { dateLabel } from './format.js'

export const rateOf = (present, total) => total ? Math.round(present * 1000 / total) / 10 : null

export function summarize(rows) {
  const present = rows.reduce((sum, row) => sum + row.present, 0)
  const total = rows.reduce((sum, row) => sum + row.total, 0)
  return { present, total, rate: rateOf(present, total) }
}

export function attendanceView(workspace) {
  const { users, courses, enrollments, sessions, attendance } = workspace
  const byId = rows => Object.fromEntries(rows.map(row => [row.id, row]))
  const courseById = byId(courses)
  const userById = byId(users)
  const records = new Map()
  for (const record of attendance) {
    if (!records.has(record.sessionId)) records.set(record.sessionId, new Map())
    records.get(record.sessionId).set(record.studentId, record)
  }
  const sessionRows = sessions.map(session => {
    const present = records.get(session.id)?.size ?? 0
    const total = session.studentIds?.length ?? 0
    return { ...session, present, total, rate: rateOf(present, total) }
  })
  const activeCourses = courses.filter(course => course.active)
  const activeEnrollments = enrollments.filter(row =>
    row.active && courseById[row.courseId]?.active && userById[row.studentId]?.active !== false)
  const completed = sessionRows.filter(session => session.endedAt)

  function studentHistory(studentId) {
    return sessions.flatMap(session => {
      const record = records.get(session.id)?.get(studentId)
      if (!record && !session.endedAt) return []
      if (session.studentIds && !session.studentIds.includes(studentId)) return []
      return [{
        id: session.id, courseId: session.courseId, title: session.title,
        startedAt: session.startedAt, record, status: record ? 'Present' : 'Absent',
        present: Number(Boolean(record)), total: 1,
      }]
    })
  }

  function studentRows(courseId) {
    const studentIds = new Set(activeEnrollments.filter(row => !courseId || row.courseId === courseId)
      .map(row => row.studentId))
    return [...studentIds].map(id => {
      const rows = studentHistory(id).filter(row => !courseId || row.courseId === courseId)
      const enrollment = courseId && activeEnrollments.find(row => row.courseId === courseId && row.studentId === id)
      return { id, student: userById[id], enrollment, ...summarize(rows) }
    }).filter(row => row.student).sort((a, b) => a.student.name.localeCompare(b.student.name))
  }

  function sessionRoster(session) {
    return (session.studentIds ?? []).map(id => {
      const record = records.get(session.id)?.get(id)
      return {
        id, student: userById[id], record,
        status: record ? 'Present' : session.endedAt ? 'Absent' : 'Pending',
      }
    }).filter(row => row.student).sort((a, b) => a.student.name.localeCompare(b.student.name))
  }

  return {
    ...workspace, activeCourses, activeEnrollments, courseById, userById, sessionRows, completed,
    studentHistory, studentRows, sessionRoster,
  }
}

export function attendanceTrend(rows, weeks) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  today.setDate(today.getDate() - (today.getDay() + 6) % 7)
  return Array.from({ length: weeks }, (_, i) => {
    const start = new Date(today)
    start.setDate(start.getDate() - (weeks - i - 1) * 7)
    const end = new Date(start)
    end.setDate(end.getDate() + 7)
    return {
      label: dateLabel(start, { day: 'numeric', month: 'short' }),
      ...summarize(rows.filter(row => Date.parse(row.startedAt) >= +start && Date.parse(row.startedAt) < +end)),
    }
  })
}
