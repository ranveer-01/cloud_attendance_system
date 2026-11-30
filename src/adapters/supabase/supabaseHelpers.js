import { supabase } from '../../config/supabaseClient.js'
import { requireActor, requireCourseManager, required, validEmail, validPassword, visibleCourses } from '../local/access.js'

export { requireActor, requireCourseManager, required, validEmail, validPassword, visibleCourses }

export const mapUser = row => row && ({
  id: row.id,
  name: row.name,
  email: row.email,
  role: row.role,
  reference: row.reference,
  department: row.department,
  active: row.active,
})

export const mapCourse = row => row && ({
  id: row.id,
  code: row.code,
  title: row.title,
  section: row.section,
  department: row.department,
  facultyId: row.faculty_id,
  location: row.location ?? '',
  description: row.description ?? '',
  term: row.term ?? '',
  active: row.active,
})

export const mapEnrollment = row => row && ({
  id: row.id,
  courseId: row.course_id,
  studentId: row.student_id,
  enrolledAt: row.enrolled_at,
  active: row.active,
})

export const mapSession = row => row && ({
  id: row.id,
  courseId: row.course_id,
  facultyId: row.faculty_id,
  title: row.title,
  startedAt: row.started_at,
  endedAt: row.ended_at,
  expiresAt: row.expires_at,
  token: row.token,
  studentIds: Array.isArray(row.student_ids) ? row.student_ids : [],
})

export const mapAttendance = row => row && ({
  id: row.id,
  sessionId: row.session_id,
  studentId: row.student_id,
  markedAt: row.marked_at,
  method: row.method,
})

export function unwrap(result) {
  if (result.error) throw new Error(result.error.message)
  return result.data
}

export async function fetchWorkspace() {
  const [usersRes, coursesRes, enrollmentsRes, sessionsRes, attendanceRes] = await Promise.all([
    supabase.from('users').select('*'),
    supabase.from('courses').select('*'),
    supabase.from('enrollments').select('*'),
    supabase.from('sessions').select('*'),
    supabase.from('attendance').select('*'),
  ])
  return {
    users: unwrap(usersRes).map(mapUser),
    courses: unwrap(coursesRes).map(mapCourse),
    enrollments: unwrap(enrollmentsRes).map(mapEnrollment),
    sessions: unwrap(sessionsRes).map(mapSession),
    attendance: unwrap(attendanceRes).map(mapAttendance),
  }
}

export function subscribeSupabase(listener) {
  const channel = supabase
    .channel('rollcall-db-sync')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'sessions' }, () => listener())
    .on('postgres_changes', { event: '*', schema: 'public', table: 'attendance' }, () => listener())
    .on('postgres_changes', { event: '*', schema: 'public', table: 'courses' }, () => listener())
    .on('postgres_changes', { event: '*', schema: 'public', table: 'enrollments' }, () => listener())
    .on('postgres_changes', { event: '*', schema: 'public', table: 'users' }, () => listener())
    .subscribe()

  return () => {
    supabase.removeChannel(channel)
  }
}