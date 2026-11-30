import { readWorkspace, updateWorkspace } from './localStore.js'
import { requireActor, requireCourseManager, required, visibleCourses } from './access.js'

export const localCourseAdapter = {
  async list(actor) {
    return visibleCourses(readWorkspace(), actor)
  },
  async save(actor, input) {
    return updateWorkspace(workspace => {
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
      const course = {
        id: current?.id ?? crypto.randomUUID(), code, section, facultyId,
        title: required(input.title, 'Course name'),
        department: required(input.department, 'Department'),
        term: required(input.term, 'Semester'),
        location: String(input.location ?? '').trim(),
        description: String(input.description ?? '').trim(),
        active: current?.active ?? true,
      }
      if (current) Object.assign(current, course)
      else workspace.courses.push(course)
      return course
    })
  },
  async setActive(actor, id, active) {
    return updateWorkspace(workspace => {
      const course = requireCourseManager(workspace, actor, id)
      if (!active && workspace.sessions.some(session => session.courseId === id && !session.endedAt)) {
        throw new Error('End the open attendance session before archiving this course.')
      }
      course.active = active
      return course
    })
  },
  async listEnrollments(actor) {
    const workspace = readWorkspace()
    const account = requireActor(workspace, actor)
    const ids = new Set(visibleCourses(workspace, actor).map(course => course.id))
    return workspace.enrollments.filter(row =>
      ids.has(row.courseId) && (account.role !== 'student' || row.studentId === account.id))
  },
  async enroll(actor, { studentId, courseId }) {
    return updateWorkspace(workspace => {
      const course = requireCourseManager(workspace, actor, courseId)
      if (!course.active) throw new Error('Restore the course before adding students.')
      const student = workspace.users.find(user => user.id === studentId && user.role === 'student' && user.active)
      if (!student) throw new Error('Choose an active student.')
      let enrollment = workspace.enrollments.find(row => row.studentId === studentId && row.courseId === courseId)
      if (enrollment?.active) throw new Error('This student is already enrolled in the course.')
      if (!enrollment) {
        enrollment = { id: crypto.randomUUID(), studentId, courseId }
        workspace.enrollments.push(enrollment)
      }
      Object.assign(enrollment, { active: true, enrolledAt: new Date().toISOString() })
      return enrollment
    })
  },
  async removeEnrollment(actor, id) {
    return updateWorkspace(workspace => {
      const row = workspace.enrollments.find(entry => entry.id === id)
      if (!row) throw new Error('This enrollment could not be found.')
      requireCourseManager(workspace, actor, row.courseId)
      row.active = false
    })
  },
}
