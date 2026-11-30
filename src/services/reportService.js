import { dateLabel, percent, timeLabel } from '../utils/format.js'

function escapeCell(value) {
  let text = String(value ?? '')
  if (/^[\s]*[=+@-]|^[\t\r\n]/.test(text)) text = `'${text}`
  return `"${text.replaceAll('"', '""')}"`
}

export function serializeCsv(rows) {
  return rows.map(row => row.map(escapeCell).join(',')).join('\r\n')
}

function download(filename, rows) {
  const file = new Blob(['\uFEFF', serializeCsv(rows)], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = `${filename}.csv`
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export const reportService = {
  sessions(sessions, courseById) {
    download('rollcall-attendance-sessions', [
      ['Course code', 'Course name', 'Session', 'Date', 'Time', 'Present', 'Roster', 'Attendance', 'Status'],
      ...sessions.map(row => [
        courseById[row.courseId]?.code, courseById[row.courseId]?.title, row.title,
        dateLabel(row.startedAt), timeLabel(row.startedAt), row.present, row.total,
        percent(row.rate), row.endedAt ? 'Completed' : 'Open',
      ]),
    ])
  },
  students(rows) {
    download('rollcall-student-attendance', [
      ['Student', 'Roll number', 'Present', 'Total', 'Attendance'],
      ...rows.map(({ student, present, total, rate }) => [student.name, student.reference, present, total, percent(rate)]),
    ])
  },
  sessionRoster(course, session, rows) {
    download(`rollcall-${course.code}-${session.id.slice(0, 16)}`, [
      ['Course', 'Session', 'Student', 'Roll number', 'Status', 'Check-in time', 'Method'],
      ...rows.map(row => [
        course.code, session.title, row.student.name, row.student.reference,
        row.status, row.record ? timeLabel(row.record.markedAt) : '', row.record?.method,
      ]),
    ])
  },
}
