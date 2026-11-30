import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, BookOpen, CalendarDays, Check, ChevronRight, CircleAlert, ScanLine } from 'rollcall-icons'
import { CourseCell, DetailLink, HistoryTable, Progress } from '../../components/attendance.jsx'
import { Alert, Button, DataTable, Empty, PageIntro, Panel, Resource, SearchField, SelectField, StatusBadge } from '../../components/ui.jsx'
import { appConfig } from '../../config/appConfig.js'
import { useApp } from '../../context/AppContext.jsx'
import { useWorkspace } from '../../hooks/useWorkspace.js'
import { summarize } from '../../utils/attendance.js'
import { dateLabel, matches, percent, timeLabel } from '../../utils/format.js'

const threshold = appConfig.attendanceThreshold

export function StudentOverview() {
  const { user } = useApp()
  const source = useWorkspace()
  return <Resource source={source}>{data => {
    const history = data.studentHistory(user.id)
    const overall = summarize(history)
    const courses = data.activeCourses.filter(course => data.activeEnrollments.some(row => row.courseId === course.id))
    const courseRows = courses.map(course => ({ ...course, ...summarize(history.filter(row => row.courseId === course.id)) }))
    const low = courseRows.filter(course => course.rate !== null && course.rate < threshold)
    const isLow = overall.rate !== null && overall.rate < threshold

    return <>
      <PageIntro title={`Hi, ${user.name.split(' ')[0]}`} meta="Student overview" description="Check in to class and keep track of your attendance.">
        <Button to="/student/scanner" icon={ScanLine}>Scan QR code</Button>
      </PageIntro>
      <section className="student-hero" aria-label="Overall attendance">
        <div className="student-score"><span>Overall attendance</span><strong>{percent(overall.rate)}</strong>
          <p>{overall.present} of {overall.total} sessions attended</p></div>
        <div className="student-hero-details">
          <Progress value={overall.rate} />
          <div><span><BookOpen size={18} /> {courses.length} enrolled {courses.length === 1 ? 'course' : 'courses'}</span>
            <span><CalendarDays size={18} /> {threshold}% attendance requirement</span></div>
        </div>
      </section>
      {(isLow || low.length > 0) && <div className="spaced-panel"><Alert tone="warning">
        <strong>{isLow ? `Your overall attendance is below ${threshold}%.` : 'One or more courses need attention.'}</strong>
        {low.length > 0 && <span> {low.map(course => `${course.title} (${percent(course.rate)})`).join(', ')}.</span>}
      </Alert></div>}
      <Panel className="spaced-panel" title="My courses" description="Attendance by course"
        action={<DetailLink to="/student/courses">All courses</DetailLink>}>
        {courseRows.length ? <div className="student-course-list">{courseRows.map(course =>
          <Link key={course.id} to={`/student/history?course=${course.id}`}>
            <CourseCell course={course} /><Progress value={course.rate} /><ChevronRight size={17} />
          </Link>)}</div> : <Empty title="No active courses" description="New enrollments will appear here." />}
      </Panel>
      <Panel className="spaced-panel" title="Recent attendance" description="Your most recent class records"
        action={<DetailLink to="/student/history">View history</DetailLink>}>
        <HistoryTable rows={history.slice(0, 5)} courses={data.courseById} compact />
      </Panel>
    </>
  }}</Resource>
}

export function StudentCourses() {
  const { user } = useApp()
  const source = useWorkspace()
  const [query, setQuery] = useState('')
  return <Resource source={source}>{data => {
    const history = data.studentHistory(user.id)
    const rows = data.courses.filter(course => matches(query, course.title, course.code, course.section))
      .map(course => ({
        ...course,
        ...summarize(history.filter(row => row.courseId === course.id)),
        enrolled: data.activeEnrollments.some(row => row.courseId === course.id),
      }))
    return <>
      <PageIntro title="My courses" description="See your enrollments, instructors and course attendance." />
      <Panel>
        <div className="table-toolbar"><SearchField value={query} onChange={setQuery} placeholder="Search courses…" /></div>
        <DataTable caption="My courses" rows={rows} empty="No courses found" columns={[
          { key: 'course', label: 'Course', render: row => <CourseCell course={row} to={`/student/history?course=${row.id}`} /> },
          { key: 'instructor', label: 'Instructor', render: row => data.userById[row.facultyId]?.name ?? '—' },
          { key: 'term', label: 'Semester' },
          { key: 'attendance', label: 'Attendance', render: row => <Progress value={row.rate} /> },
          { key: 'status', label: 'Enrollment', render: row => <StatusBadge status={row.enrolled ? 'Active' : 'Inactive'} /> },
        ]} />
      </Panel>
    </>
  }}</Resource>
}

export function StudentHistory() {
  const source = useWorkspace()
  const { user } = useApp()
  const [params, setParams] = useSearchParams()
  const [status, setStatus] = useState('')
  const [query, setQuery] = useState('')
  const courseId = params.get('course') || ''
  return <Resource source={source}>{data => {
    const rows = data.studentHistory(user.id).filter(row => {
      const course = data.courseById[row.courseId]
      return (!courseId || courseId === row.courseId) && (!status || status === row.status) &&
        matches(query, course?.title, course?.code, row.title)
    })
    return <>
      <PageIntro title="Attendance history" description="Review every class and check the status of each session.">
        <Button to="/student/scanner" icon={ScanLine}>Scan QR code</Button>
      </PageIntro>
      <Panel>
        <div className="table-toolbar">
          <SearchField value={query} onChange={setQuery} placeholder="Search sessions…" />
          <SelectField className="filter" label="Course" value={courseId} onChange={event =>
            setParams(event.target.value ? { course: event.target.value } : {}, { replace: true })}>
            <option value="">All courses</option>{data.courses.map(course =>
              <option key={course.id} value={course.id}>{course.code} · {course.title}</option>)}
          </SelectField>
          <SelectField className="filter" label="Attendance status" value={status} onChange={event => setStatus(event.target.value)}>
            <option value="">All statuses</option><option>Present</option><option>Absent</option>
          </SelectField>
        </div>
        <HistoryTable rows={rows} courses={data.courseById} />
        <div className="table-footer">{rows.length} {rows.length === 1 ? 'record' : 'records'}</div>
      </Panel>
    </>
  }}</Resource>
}

export function StudentAttendanceDetails() {
  const { id } = useParams()
  const { user } = useApp()
  const source = useWorkspace()
  return <Resource source={source}>{data => {
    const entry = data.studentHistory(user.id).find(row => row.id === id)
    if (!entry) return <Empty title="Attendance record unavailable">
      <Button variant="secondary" to="/student/history">Back to history</Button>
    </Empty>
    const course = data.courseById[entry.courseId]
    return <>
      <Link className="text-link back-link" to="/student/history"><ArrowLeft size={15} /> Attendance history</Link>
      <PageIntro title={entry.title} description={course.title} meta={`${course.code} · ${course.section}`} />
      <Panel title="Attendance details" className="detail-panel">
        <div className="detail-status"><span className={entry.record ? 'present' : 'absent'}>{entry.record ? <Check size={23} /> : <CircleAlert size={23} />}</span>
          <div><StatusBadge status={entry.status} /><p>{entry.record ? 'Your attendance was recorded for this class.' : 'No check-in was recorded for this class.'}</p></div>
        </div>
        <dl className="definition-list">
          <div><dt>Class date</dt><dd>{dateLabel(entry.startedAt)}</dd></div>
          <div><dt>Session time</dt><dd>{timeLabel(entry.startedAt)}</dd></div>
          <div><dt>Check-in time</dt><dd>{entry.record ? timeLabel(entry.record.markedAt) : '—'}</dd></div>
          <div><dt>Check-in method</dt><dd>{entry.record ? (entry.record.method === 'qr' ? 'QR scan' : 'Session code') : '—'}</dd></div>
          <div><dt>Instructor</dt><dd>{data.userById[course.facultyId]?.name ?? '—'}</dd></div>
        </dl>
      </Panel>
    </>
  }}</Resource>
}
