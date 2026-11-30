import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Activity, ArrowRight, BookOpen, CalendarDays, ChevronRight, GraduationCap, ListChecks, Plus, ShieldCheck, UsersRound } from 'rollcall-icons'
import { CourseCell, DetailLink, MetricStrip, NameCell, Progress, SessionsTable, TrendPanel } from '../../components/attendance.jsx'
import { ConfirmDialog, EnrollmentEditor, UserEditor } from '../../components/editors.jsx'
import { Button, DataTable, PageIntro, Panel, Resource, SearchField, SelectField, StatusBadge } from '../../components/ui.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { useWorkspace } from '../../hooks/useWorkspace.js'
import { courseService } from '../../services/courseService.js'
import { userService } from '../../services/userService.js'
import { summarize } from '../../utils/attendance.js'
import { dateLabel, matches, number, percent, roleName } from '../../utils/format.js'

const destinations = [
  { to: '/admin/students', title: 'Students', icon: GraduationCap },
  { to: '/admin/faculty', title: 'Faculty', icon: UsersRound },
  { to: '/admin/courses', title: 'Courses', icon: BookOpen },
  { to: '/admin/enrollments', title: 'Enrollments', icon: ListChecks },
  { to: '/admin/accounts', title: 'User accounts', icon: ShieldCheck },
]

export function AdminOverview() {
  const source = useWorkspace()
  return <Resource source={source}>{data => {
    const overall = summarize(data.completed)
    const active = role => data.users.filter(user => user.active && user.role === role).length
    return <>
      <PageIntro title="Administration" meta="University overview" description="Manage the academic directory and monitor attendance across the university.">
        <Button to="/admin/system" icon={Activity}>System overview</Button>
      </PageIntro>
      <MetricStrip items={[
        { label: 'Students', value: active('student'), detail: 'Active accounts', icon: GraduationCap },
        { label: 'Faculty', value: active('faculty'), detail: 'Active accounts', icon: UsersRound, tone: 'purple' },
        { label: 'Courses', value: data.activeCourses.length, detail: 'Active catalog', icon: BookOpen, tone: 'green' },
        { label: 'Attendance sessions', value: data.sessionRows.length, detail: `${data.completed.length} completed`, icon: CalendarDays, tone: 'gold' },
      ]} />
      <div className="admin-overview-grid">
        <Panel title="Academic directory" description="Manage people, classes and access.">
          <div className="directory-links">{destinations.map(({ to, title, icon: Icon }) =>
            <Link key={to} to={to}><span><Icon size={18} /></span><strong>{title}</strong><ChevronRight size={17} /></Link>)}</div>
        </Panel>
        <Panel title="Campus attendance" description="Across all completed sessions" className="campus-attendance">
          <div><strong>{percent(overall.rate)}</strong><Progress value={overall.rate} />
            <p>{number(overall.present)} check-ins across {number(overall.total)} expected attendances.</p>
            <DetailLink to="/admin/system">View attendance statistics</DetailLink>
          </div>
        </Panel>
      </div>
      <Panel title="Recent attendance sessions" action={<DetailLink to="/admin/system">View all activity</DetailLink>}>
        <SessionsTable rows={data.sessionRows.slice(0, 5)} courses={data.courseById} />
      </Panel>
    </>
  }}</Resource>
}

export function AdminUsers({ role }) {
  const source = useWorkspace()
  const { user } = useApp()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [editor, setEditor] = useState(null)
  const [confirm, setConfirm] = useState(null)
  const title = role === 'student' ? 'Manage students' : role === 'faculty' ? 'Manage faculty' : 'User accounts'

  return <Resource source={source}>{data => {
    const rows = data.users.filter(account => (!(role || roleFilter) || account.role === (role || roleFilter))
      && (!status || account.active === (status === 'active')) &&
      matches(query, account.name, account.email, account.reference, account.department))
      .sort((a, b) => a.name.localeCompare(b.name))
    return <>
      <PageIntro title={title} description={role ? `Manage ${roleName[role].toLowerCase()} profiles and account access.` : 'Create and manage sign-in access for all workspace roles.'}>
        <Button icon={Plus} onClick={() => setEditor({})}>Add {role || 'account'}</Button>
      </PageIntro>
      <Panel>
        <div className="table-toolbar">
          <SearchField value={query} onChange={setQuery} placeholder="Search name, email or ID…" />
          {!role && <SelectField className="filter" label="Role" value={roleFilter} onChange={event => setRoleFilter(event.target.value)}>
            <option value="">All roles</option>{Object.entries(roleName).map(([key, label]) => <option value={key} key={key}>{label}</option>)}
          </SelectField>}
          <SelectField className="filter" label="Account status" value={status} onChange={event => setStatus(event.target.value)}>
            <option value="">All statuses</option><option value="active">Active</option><option value="inactive">Inactive</option>
          </SelectField>
        </div>
        <DataTable caption={title} rows={rows} empty="No accounts found" columns={[
          { key: 'name', label: 'Name', render: row => <NameCell user={row} /> },
          { key: 'email', label: 'Email address' },
          ...(role ? [] : [{ key: 'role', label: 'Role', render: row => roleName[row.role] }]),
          { key: 'department', label: role === 'student' ? 'Programme' : 'Department' },
          { key: 'status', label: 'Status', render: row => <StatusBadge status={row.active ? 'Active' : 'Inactive'} /> },
          { key: 'actions', label: <span className="sr-only">Actions</span>, className: 'table-end',
            render: row => <div className="table-actions">
              <button className="plain-button" aria-label={`Edit ${row.name}`} onClick={() => setEditor({ account: row })}>Edit</button>
              {row.id !== user.id && <button className="plain-button" aria-label={`${row.active ? 'Deactivate' : 'Activate'} ${row.name}`}
                onClick={() => setConfirm(row)}>{row.active ? 'Deactivate' : 'Activate'}</button>}
            </div> },
        ]} />
        <div className="table-footer">{rows.length} {rows.length === 1 ? 'account' : 'accounts'}</div>
      </Panel>
      {editor && <UserEditor account={editor.account} initialRole={role} onClose={() => setEditor(null)} />}
      {confirm && <ConfirmDialog title={confirm.active ? 'Deactivate account?' : 'Activate account?'}
        description={confirm.active ? `${confirm.name} will lose sign-in access. Their existing records will be kept.` : `${confirm.name} will regain access to the workspace.`}
        label={confirm.active ? 'Deactivate' : 'Activate'} destructive={confirm.active}
        onConfirm={() => userService.setActive(user, confirm.id, !confirm.active)} onClose={() => setConfirm(null)}
        success={confirm.active ? 'Account deactivated.' : 'Account activated.'} />}
    </>
  }}</Resource>
}

export function AdminEnrollments() {
  const source = useWorkspace()
  const { user } = useApp()
  const [query, setQuery] = useState('')
  const [courseId, setCourseId] = useState('')
  const [editor, setEditor] = useState(false)
  const [confirm, setConfirm] = useState(null)

  return <Resource source={source}>{data => {
    const rows = data.enrollments.filter(row => row.active && (!courseId || row.courseId === courseId))
      .map(row => ({ ...row, student: data.userById[row.studentId], course: data.courseById[row.courseId] }))
      .filter(row => row.student && row.course && matches(query, row.student.name, row.student.reference, row.course.title, row.course.code))
      .sort((a, b) => b.enrolledAt.localeCompare(a.enrolledAt))
    return <>
      <PageIntro title="Manage enrollments" description="Add students to class rosters and review existing enrollments.">
        <Button icon={Plus} onClick={() => setEditor(true)} disabled={!data.activeCourses.length}>Add enrollment</Button>
      </PageIntro>
      <Panel>
        <div className="table-toolbar">
          <SearchField value={query} onChange={setQuery} placeholder="Search students or courses…" />
          <SelectField className="filter" label="Course" value={courseId} onChange={event => setCourseId(event.target.value)}>
            <option value="">All courses</option>
            {data.courses.map(course => <option key={course.id} value={course.id}>{course.code} · {course.section}</option>)}
          </SelectField>
        </div>
        <DataTable caption="Course enrollments" rows={rows} empty="No enrollments found" columns={[
          { key: 'student', label: 'Student', render: row => <NameCell user={row.student} /> },
          { key: 'course', label: 'Course', render: row => <CourseCell course={row.course} /> },
          { key: 'date', label: 'Enrolled on', render: row => dateLabel(row.enrolledAt) },
          { key: 'status', label: 'Status', render: row => <StatusBadge status={row.student.active && row.course.active ? 'Active' : 'Inactive'} /> },
          { key: 'action', label: <span className="sr-only">Action</span>, className: 'table-end',
            render: row => <button className="plain-button danger-text" onClick={() => setConfirm(row)}>Remove</button> },
        ]} />
        <div className="table-footer">{rows.length} {rows.length === 1 ? 'enrollment' : 'enrollments'}</div>
      </Panel>
      {editor && <EnrollmentEditor courses={data.activeCourses} students={data.users.filter(row => row.role === 'student')}
        enrollments={data.enrollments} initialCourse={data.activeCourses.some(course => course.id === courseId) ? courseId : undefined}
        onClose={() => setEditor(false)} />}
      {confirm && <ConfirmDialog title="Remove enrollment?" description={`Remove ${confirm.student.name} from ${confirm.course.title}. Previous attendance will be kept.`}
        label="Remove enrollment" onConfirm={() => courseService.removeEnrollment(user, confirm.id)} onClose={() => setConfirm(null)}
        success="Enrollment removed." />}
    </>
  }}</Resource>
}

export function AdminSystem() {
  const source = useWorkspace()
  const [range, setRange] = useState(6)
  const [courseId, setCourseId] = useState('')
  return <Resource source={source}>{data => {
    const rows = data.sessionRows.filter(row => !courseId || row.courseId === courseId)
    const completed = rows.filter(row => row.endedAt)
    const overall = summarize(completed)
    const courses = data.courses.filter(row => !courseId || row.id === courseId)
      .map(course => ({ ...course, ...summarize(completed.filter(row => row.courseId === course.id)) }))
    return <>
      <PageIntro title="System overview" description="Review aggregate attendance and session activity across the university.">
        <Button to="/admin" icon={ArrowRight} variant="secondary">Back to administration</Button>
      </PageIntro>
      <div className="section-filters">
        <SelectField className="filter" label="Course" value={courseId} onChange={event => setCourseId(event.target.value)}>
          <option value="">All courses</option>
          {data.courses.map(course => <option key={course.id} value={course.id}>{course.code} · {course.title}</option>)}
        </SelectField>
        <SelectField className="filter" label="Trend range" value={range} onChange={event => setRange(Number(event.target.value))}>
          <option value={4}>Last 4 weeks</option><option value={6}>Last 6 weeks</option><option value={8}>Last 8 weeks</option>
        </SelectField>
      </div>
      <MetricStrip items={[
        { label: 'Average attendance', value: percent(overall.rate), icon: Activity, tone: 'green' },
        { label: 'Recorded check-ins', value: overall.present, icon: ListChecks },
        { label: 'Completed sessions', value: completed.length, icon: CalendarDays, tone: 'gold' },
        { label: 'Open sessions', value: rows.length - completed.length, icon: CalendarDays, tone: 'purple' },
      ]} />
      <TrendPanel rows={completed} weeks={range} />
      <Panel className="spaced-panel" title="Attendance by course">
        <DataTable caption="Attendance by course" rows={courses} columns={[
          { key: 'course', label: 'Course', render: row => <CourseCell course={row} /> },
          { key: 'present', label: 'Check-ins' }, { key: 'total', label: 'Expected' },
          { key: 'attendance', label: 'Attendance', render: row => <Progress value={row.rate} /> },
        ]} />
      </Panel>
      <Panel className="spaced-panel" title="Session activity">
        <SessionsTable rows={rows} courses={data.courseById} />
      </Panel>
    </>
  }}</Resource>
}
