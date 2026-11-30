import { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { useAction } from '../hooks/useAction.js'
import { courseService } from '../services/courseService.js'
import { userService } from '../services/userService.js'
import { roleName } from '../utils/format.js'
import { Alert, Button, Dialog, SelectField, TextField } from './ui.jsx'

function valuesOf(event) {
  event.preventDefault()
  return Object.fromEntries(new FormData(event.currentTarget))
}

function DialogControls({ busy, invalid = false, close, label }) {
  return <footer className="dialog-controls">
    <Button variant="secondary" onClick={close} disabled={busy}>Cancel</Button>
    <Button type="submit" disabled={busy || invalid}>{label}</Button>
  </footer>
}

export function CourseEditor({ course, faculty, onClose }) {
  const { user } = useApp()
  const action = useAction()

  async function save(event) {
    const input = valuesOf(event)
    const completed = await action.run(() => courseService.save(user, { ...input, id: course?.id }),
      course ? 'Course updated.' : 'Course created.')
    if (completed) onClose()
  }

  return <Dialog title={course ? 'Edit course' : 'Add a course'} description="Set the course information used in schedules and attendance reports."
    onClose={onClose} busy={action.busy}>
    <form onSubmit={save} className="form-stack">
      <Alert>{action.error}</Alert>
      <div className="form-grid">
        <TextField label="Course code" name="code" defaultValue={course?.code} placeholder="UCS531" required autoFocus />
        <TextField label="Section" name="section" defaultValue={course?.section} placeholder="COE 4A" required />
        <TextField label="Course name" name="title" className="field-wide" defaultValue={course?.title} required />
        <TextField label="Department" name="department" className="field-wide" defaultValue={course?.department ?? (user.role === 'faculty' ? user.department : '')} required />
        <TextField label="Semester" name="term" defaultValue={course?.term} placeholder="Odd semester" required />
        <TextField label="Location" name="location" defaultValue={course?.location} />
        {user.role === 'admin' && <SelectField label="Faculty member" name="facultyId" className="field-wide" required defaultValue={course?.facultyId ?? ''}>
          <option value="">Select a faculty member</option>
          {faculty.filter(person => person.active || person.id === course?.facultyId).map(person =>
            <option value={person.id} key={person.id}>{person.name}{person.active ? '' : ' (inactive)'}</option>)}
        </SelectField>}
        <label className="field field-wide"><span>Description</span><textarea name="description" rows={3} defaultValue={course?.description} /></label>
      </div>
      <DialogControls busy={action.busy} close={onClose} label="Save course" />
    </form>
  </Dialog>
}

export function EnrollmentEditor({ courses, students, enrollments, initialCourse, onClose }) {
  const { user } = useApp()
  const [courseId, setCourseId] = useState(initialCourse ?? '')
  const [studentId, setStudentId] = useState('')
  const action = useAction()
  const enrolled = new Set(enrollments.filter(row => row.active && row.courseId === courseId).map(row => row.studentId))
  const available = students.filter(student => student.active && !enrolled.has(student.id))
    .sort((a, b) => a.name.localeCompare(b.name))

  async function save(event) {
    event.preventDefault()
    const completed = await action.run(() => courseService.enroll(user, { courseId, studentId }), 'Student enrolled.')
    if (completed) onClose()
  }

  return <Dialog title="Add enrollment" description="Add an active student to the course roster." onClose={onClose} busy={action.busy}>
    <form className="form-stack" onSubmit={save}>
      <Alert>{action.error}</Alert>
      <SelectField label="Course" required value={courseId} autoFocus onChange={event => { setCourseId(event.target.value); setStudentId('') }}>
        <option value="">Select a course</option>{courses.map(course =>
          <option key={course.id} value={course.id}>{course.code} · {course.title} ({course.section})</option>)}
      </SelectField>
      <SelectField label="Student" required disabled={!courseId} value={studentId} onChange={event => setStudentId(event.target.value)}>
        <option value="">{!courseId || available.length ? 'Select a student' : 'All active students are enrolled'}</option>
        {available.map(student => <option key={student.id} value={student.id}>{student.name} · {student.reference}</option>)}
      </SelectField>
      <DialogControls busy={action.busy} invalid={!courseId || !studentId || !available.length} close={onClose} label="Enroll student" />
    </form>
  </Dialog>
}

export function UserEditor({ account, initialRole, onClose }) {
  const { user } = useApp()
  const action = useAction()
  const [role, setRole] = useState(account?.role ?? initialRole ?? 'student')

  async function save(event) {
    const input = valuesOf(event)
    const completed = await action.run(() => userService.save(user, { ...input, id: account?.id, role }),
      account ? 'Account updated.' : 'Account created.')
    if (completed) onClose()
  }

  return <Dialog title={account ? 'Edit account' : `Add ${initialRole ? roleName[initialRole].toLowerCase() : 'account'}`}
    description="Manage profile information and demo sign-in credentials." onClose={onClose} busy={action.busy}>
    <form className="form-stack" onSubmit={save}>
      <Alert>{action.error}</Alert>
      <div className="form-grid">
        <TextField label="Full name" className="field-wide" name="name" defaultValue={account?.name} required autoFocus />
        <TextField label="Email address" className="field-wide" name="email" type="email" defaultValue={account?.email} required />
        <SelectField label="Role" value={role} disabled={Boolean(account || initialRole)} onChange={event => setRole(event.target.value)}>
          {Object.entries(roleName).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </SelectField>
        <TextField label={role === 'student' ? 'Roll number' : 'Staff ID'} name="reference" defaultValue={account?.reference} required />
        <TextField label={role === 'student' ? 'Programme' : 'Department'} className="field-wide" name="department"
          defaultValue={account?.department} required />
        <TextField label={account ? 'New password (optional)' : 'Temporary password'} className="field-wide" name="password"
          type="password" autoComplete="new-password" required={!account} minLength={8} help="Use at least eight characters." />
      </div>
      <DialogControls busy={action.busy} close={onClose} label="Save account" />
    </form>
  </Dialog>
}

export function ConfirmDialog({ title, description, label, onClose, onConfirm, success, destructive = true }) {
  const action = useAction()
  async function confirm() {
    if (await action.run(onConfirm, success)) onClose()
  }
  return <Dialog title={title} description={description} onClose={onClose} busy={action.busy}>
    <Alert>{action.error}</Alert>
    <footer className="dialog-controls">
      <Button variant="secondary" disabled={action.busy} onClick={onClose}>Cancel</Button>
      <Button variant={destructive ? 'danger' : 'primary'} disabled={action.busy} onClick={confirm}>{label}</Button>
    </footer>
  </Dialog>
}
