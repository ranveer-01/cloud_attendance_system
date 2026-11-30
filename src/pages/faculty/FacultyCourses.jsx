import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, BookOpen, ChevronRight, Plus, ScanLine, Settings2 } from 'rollcall-icons'
import { CourseCell, NameCell, Progress, SessionsTable } from '../../components/attendance.jsx'
import { ConfirmDialog, CourseEditor, EnrollmentEditor } from '../../components/editors.jsx'
import { Button, DataTable, Empty, PageIntro, Panel, Resource, SearchField, SelectField, StatusBadge } from '../../components/ui.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { useWorkspace } from '../../hooks/useWorkspace.js'
import { appConfig } from '../../config/appConfig.js'
import { courseService } from '../../services/courseService.js'
import { summarize } from '../../utils/attendance.js'
import { matches, percent } from '../../utils/format.js'

export function CourseManager({ admin = false }) {
  const source = useWorkspace()
  const { user } = useApp()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [editor, setEditor] = useState(null)
  const [confirm, setConfirm] = useState(null)

  return <Resource source={source}>{data => {
    const rows = data.courses.filter(course => matches(query, course.title, course.code, course.section, course.department) &&
      (status === 'all' || course.active === (status === 'active')))
    const columns = [
      { key: 'course', label: 'Course', render: row => <CourseCell course={row} to={admin ? undefined : `/faculty/courses/${row.id}`} /> },
      { key: 'department', label: 'Department' },
      ...(admin ? [{ key: 'faculty', label: 'Faculty', render: row => data.userById[row.facultyId]?.name || '—' }] : []),
      { key: 'students', label: 'Students', render: row => data.activeEnrollments.filter(entry => entry.courseId === row.id).length },
      { key: 'term', label: 'Semester' },
      { key: 'status', label: 'Status', render: row => <StatusBadge status={row.active ? 'Active' : 'Archived'} /> },
      { key: 'actions', label: <span className="sr-only">Actions</span>, className: 'table-end', render: row =>
        admin ? <div className="table-actions">
          <button className="plain-button" onClick={() => setEditor({ course: row })}>Edit</button>
          <button className="plain-button" onClick={() => setConfirm(row)}>{row.active ? 'Archive' : 'Restore'}</button>
        </div> : <Link className="icon-button" to={`/faculty/courses/${row.id}`} aria-label={`View ${row.title}`}><ChevronRight size={17} /></Link> },
    ]
    return <>
      <PageIntro title={admin ? 'Manage courses' : 'My courses'} description={admin ? 'Add courses, assign faculty and manage the university catalog.' : 'Manage your assigned courses, class rosters and attendance sessions.'}>
        <Button icon={Plus} onClick={() => setEditor({})}>Add course</Button>
      </PageIntro>
      <Panel>
        <div className="table-toolbar">
          <SearchField value={query} onChange={setQuery} placeholder="Search courses…" />
          <SelectField className="filter" label="Course status" value={status} onChange={event => setStatus(event.target.value)}>
            <option value="all">All statuses</option><option value="active">Active</option><option value="archived">Archived</option>
          </SelectField>
        </div>
        <DataTable columns={columns} rows={rows} caption="Course catalog" empty="No courses found"
          description="Add a course or adjust your filters." />
        <div className="table-footer">{rows.length} {rows.length === 1 ? 'course' : 'courses'}</div>
      </Panel>
      {editor && <CourseEditor course={editor.course} faculty={data.users.filter(person => person.role === 'faculty')} onClose={() => setEditor(null)} />}
      {confirm && <ConfirmDialog title={confirm.active ? 'Archive course?' : 'Restore course?'}
        description={confirm.active ? `${confirm.title} will close to new enrollments and sessions. Its history will be kept.` : `${confirm.title} will be available for new enrollments and sessions.`}
        label={confirm.active ? 'Archive course' : 'Restore course'} destructive={confirm.active}
        onConfirm={() => courseService.setActive(user, confirm.id, !confirm.active)} onClose={() => setConfirm(null)}
        success={confirm.active ? 'Course archived.' : 'Course restored.'} />}
    </>
  }}</Resource>
}

export default function CourseDetails() {
  const { id } = useParams()
  const { user } = useApp()
  const source = useWorkspace()
  const [tab, setTab] = useState('roster')
  const [edit, setEdit] = useState(false)
  const [enroll, setEnroll] = useState(false)
  const [confirm, setConfirm] = useState(null)

  return <Resource source={source}>{data => {
    const course = data.courseById[id]
    if (!course) return <Empty title="Course unavailable" description="Choose a course from your catalog.">
      <Button to="/faculty/courses" variant="secondary">Back to courses</Button>
    </Empty>
    const sessions = data.sessionRows.filter(row => row.courseId === id)
    const roster = data.studentRows(id)
    const columns = [
      { key: 'name', label: 'Student', render: row => <NameCell user={row.student} /> },
      { key: 'department', label: 'Programme', render: row => row.student.department },
      { key: 'sessions', label: 'Attended', render: row => `${row.present} / ${row.total}` },
      { key: 'rate', label: 'Attendance', render: row => <Progress value={row.rate} /> },
      { key: 'action', label: <span className="sr-only">Actions</span>, className: 'table-end',
        render: row => <button className="plain-button danger-text" onClick={() => setConfirm({ enrollment: row })}>Remove</button> },
    ]
    return <>
      <Link to="/faculty/courses" className="text-link back-link"><ArrowLeft size={15} /> My courses</Link>
      <PageIntro title={course.title} description={course.description} meta={`${course.code} · ${course.section}`}>
        <Button icon={Settings2} variant="secondary" onClick={() => setEdit(true)}>Edit course</Button>
        {course.active && <Button icon={ScanLine} to={`/faculty/sessions/new?course=${id}`}>Start attendance</Button>}
      </PageIntro>
      <div className="course-summary panel">
        <div><BookOpen size={21} /><strong>{course.section}</strong><span>{course.term}</span></div>
        <div><span>Department</span><strong>{course.department}</strong></div>
        <div><span>Location</span><strong>{course.location || '—'}</strong></div>
        <div><span>Attendance</span><strong>{percent(summarize(sessions.filter(row => row.endedAt)).rate)}</strong></div>
        <div><span>Course status</span><StatusBadge status={course.active ? 'Active' : 'Archived'} /></div>
      </div>
      <Panel>
        <div className="panel-tabs">
          <div className="tabs" aria-label="Course sections">
            <button onClick={() => setTab('roster')} aria-pressed={tab === 'roster'}>Student roster <small>{roster.length}</small></button>
            <button onClick={() => setTab('sessions')} aria-pressed={tab === 'sessions'}>Sessions <small>{sessions.length}</small></button>
          </div>
          {tab === 'roster' && course.active && <Button icon={Plus} variant="secondary" onClick={() => setEnroll(true)}>Enroll student</Button>}
        </div>
        {tab === 'roster' ? <DataTable columns={columns} rows={roster} caption="Course student roster" empty="No active students"
          description="Enroll a student to add them to the class roster." /> :
          <SessionsTable rows={sessions} courses={data.courseById} linkBase="/faculty/records" />}
      </Panel>
      <button className="plain-button back-link" onClick={() => setConfirm({ course })}>{course.active ? 'Archive course' : 'Restore course'}</button>
      {edit && <CourseEditor course={course} onClose={() => setEdit(false)} />}
      {enroll && <EnrollmentEditor courses={[course]} students={data.users.filter(row => row.role === 'student')}
        enrollments={data.enrollments} initialCourse={id} onClose={() => setEnroll(false)} />}
      {confirm?.enrollment && <ConfirmDialog title="Remove enrollment?"
        description={`Remove ${confirm.enrollment.student.name} from the roster for new sessions. Existing records will be kept.`}
        label="Remove student" onConfirm={() => courseService.removeEnrollment(user, confirm.enrollment.enrollment.id)}
        onClose={() => setConfirm(null)} success="Enrollment removed." />}
      {confirm?.course && <ConfirmDialog title={course.active ? 'Archive course?' : 'Restore course?'}
        description={course.active ? 'New attendance sessions and enrollments will be paused for this course.' : 'This course will be available for sessions and enrollments.'}
        label={course.active ? 'Archive course' : 'Restore course'} destructive={course.active}
        onConfirm={() => courseService.setActive(user, id, !course.active)} onClose={() => setConfirm(null)}
        success={course.active ? 'Course archived.' : 'Course restored.'} />}
    </>
  }}</Resource>
}

export function FacultyStudents() {
  const source = useWorkspace()
  const [query, setQuery] = useState('')
  const [courseId, setCourseId] = useState('')
  const [enroll, setEnroll] = useState(false)
  return <Resource source={source}>{data => {
    const rows = data.studentRows(courseId).filter(({ student }) => matches(query, student.name, student.reference, student.email))
    return <>
      <PageIntro title="Students" description="Find students on your course rosters and review their attendance.">
        <Button icon={Plus} onClick={() => setEnroll(true)} disabled={!data.activeCourses.length}>Enroll student</Button>
      </PageIntro>
      <Panel>
        <div className="table-toolbar">
          <SearchField value={query} onChange={setQuery} placeholder="Search name or roll number…" />
          <SelectField className="filter" label="Course" value={courseId} onChange={event => setCourseId(event.target.value)}>
            <option value="">All courses</option>
            {data.activeCourses.map(row => <option value={row.id} key={row.id}>{row.code} · {row.section}</option>)}
          </SelectField>
        </div>
        <DataTable caption="Enrolled students" rows={rows} columns={[
          { key: 'name', label: 'Student', render: row => <NameCell user={row.student} /> },
          { key: 'email', label: 'Email', render: row => row.student.email },
          { key: 'department', label: 'Programme', render: row => row.student.department },
          { key: 'attended', label: 'Attended', render: row => `${row.present} / ${row.total}` },
          { key: 'rate', label: 'Attendance', render: row => <Progress value={row.rate} /> },
          { key: 'threshold', label: 'Status', render: row =>
            row.rate === null ? '—' : row.rate < appConfig.attendanceThreshold ? <span className="danger-text">Below threshold</span> : <span className="positive-text">On track</span> },
        ]} />
        <div className="table-footer">{rows.length} {rows.length === 1 ? 'student' : 'students'}</div>
      </Panel>
      {enroll && <EnrollmentEditor courses={data.activeCourses} students={data.users.filter(row => row.role === 'student')}
        enrollments={data.enrollments} initialCourse={courseId || undefined} onClose={() => setEnroll(false)} />}
    </>
  }}</Resource>
}
