import { userService } from './userService.js'
import { courseService } from './courseService.js'
import { attendanceService } from './attendanceService.js'
import { sessionService } from './sessionService.js'

export async function loadWorkspace(actor) {
  const [users, courses, enrollments, sessions, attendance] = await Promise.all([
    userService.list(actor),
    courseService.list(actor),
    courseService.listEnrollments(actor),
    sessionService.list(actor),
    attendanceService.list(actor),
  ])
  return {
    users, courses, enrollments, attendance,
    sessions: [...sessions].sort((left, right) => right.startedAt.localeCompare(left.startedAt)),
  }
}
