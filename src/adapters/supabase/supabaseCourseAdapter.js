import { supabase } from '../../config/supabaseClient.js'
import {
  fetchWorkspace, mapCourse, mapEnrollment, requireActor, requireCourseManager, required, unwrap, visibleCourses,
} from './supabaseHelpers.js'

export const supabaseCourseAdapter = {
  async list(actor) {
    return visibleCourses(await fetchWorkspace(), actor)
  },
  async save(actor, input) {
    const workspace = await fetchWorkspace()
    const account = requireActor(workspace, actor, ['admin', 'faculty'])
    const current = input.id ? requireCourseManager(workspace, actor, input.id) : null
    const facultyId = account.role === 'faculty' ? account.id : input.facultyId
    const faculty = workspace.users.find(row => row.id === facultyId && row.role === 'faculty')
    if (!faculty || (!faculty.active && current?.facultyId !== faculty.id)) {
      throw new Error('Choose an active faculty member.')
    }
    const code = required(input.code, 'Course code').toUpperCase()
    const section = required(input.section, 'Section')
    if (workspace.courses.some(course => course.id !== input.id &&
      course.code === code && course.section.toLowerCase() === section.toLowerCase())) {
      throw new Error('A course with this code and section already exists.')
    }
    if (current && current.facultyId !== facultyId &&
      workspace.sessions.some(session => session.courseId === current.id && !session.endedAt)) {
      throw new Error('End the open attendance session before reassigning the course.')
    }
    const payload = {
      id: current?.id ?? crypto.randomUUID(),
      code,
      section,
      faculty_id: facultyId,
      title: required(input.title, 'Course name'),
      department: required(input.department, 'Department'),
      term: required(input.term, 'Semester'),
      location: String(input.location ?? '').trim(),
      description: String(input.description ?? '').trim(),
      active: current?.active ?? true,
    }
    const saved = current
      ? unwrap(await supabase.from('courses').update(payload).eq('id', current.id).select().single())
      : unwrap(await supabase.from('courses').insert(payload).select().single())
    return mapCourse(saved)
  },
  async setActive(actor, id, active) {
    const workspace = await fetchWorkspace()
    requireCourseManager(workspace, actor, id)
    if (!active && workspace.sessions.some(session => session.courseId === id && !session.endedAt)) {
      throw new Error('End the open attendance session before archiving this course.')
    }
    const updated = unwrap(await supabase.from('courses').update({ active }).eq('id', id).select().single())
    return mapCourse(updated)
  },
  async listEnrollments(actor) {
    const workspace = await fetchWorkspace()
    const account = requireActor(workspace, actor)
    const ids = new Set(visibleCourses(workspace, actor).map(course => course.id))
    return workspace.enrollments.filter(row =>
      ids.has(row.courseId) && (account.role !== 'student' || row.studentId === account.id))
  },
  async enroll(actor, { studentId, courseId }) {
    const workspace = await fetchWorkspace()
    const course = requireCourseManager(workspace, actor, courseId)
    if (!course.active) throw new Error('Restore the course before adding students.')
    const student = workspace.users.find(user => user.id === studentId && user.role === 'student' && user.active)
    if (!student) throw new Error('Choose an active student.')
    const existing = workspace.enrollments.find(row => row.studentId === studentId && row.courseId === courseId)
    if (existing?.active) throw new Error('This student is already enrolled in the course.')

    const enrolledAt = new Date().toISOString()
    const saved = existing
      ? unwrap(await supabase.from('enrollments').update({ active: true, enrolled_at: enrolledAt }).eq('id', existing.id).select().single())
      : unwrap(await supabase.from('enrollments').insert({
        id: crypto.randomUUID(), student_id: studentId, course_id: courseId, active: true, enrolled_at: enrolledAt,
      }).select().single())
    return mapEnrollment(saved)
  },
  async removeEnrollment(actor, id) {
    const workspace = await fetchWorkspace()
    const row = workspace.enrollments.find(entry => entry.id === id)
    if (!row) throw new Error('This enrollment could not be found.')
    requireCourseManager(workspace, actor, row.courseId)
    unwrap(await supabase.from('enrollments').update({ active: false }).eq('id', id))
  },
}
