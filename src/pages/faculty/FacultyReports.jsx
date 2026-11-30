import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowDownToLine, ArrowLeft, CalendarDays, ChartNoAxesCombined, ClipboardList, ScanLine, UsersRound } from 'rollcall-icons'
import { MetricStrip, NameCell, Progress, SessionsTable, TrendPanel } from '../../components/attendance.jsx'
import { Button, DataTable, Empty, PageIntro, Panel, Resource, SearchField, SelectField, StatusBadge } from '../../components/ui.jsx'
import { appConfig } from '../../config/appConfig.js'
import { useWorkspace } from '../../hooks/useWorkspace.js'
import { reportService } from '../../services/reportService.js'
import { summarize } from '../../utils/attendance.js'
import { dateLabel, matches, percent, timeLabel } from '../../utils/format.js'

function CourseFilter({ data, value, onChange }) {
  return <SelectField className="filter" label="Course" value={value} onChange={event => onChange(event.target.value)}>
    <option value="">All courses</option>
    {data.courses.map(course => <option key={course.id} value={course.id}>{course.code} · {course.section}</option>)}
  </SelectField>
}

export function FacultyRecords() {
  const source = useWorkspace()
  const [courseId, setCourseId] = useState('')
  const [status, setStatus] = useState('')
  const [query, setQuery] = useState('')
  return <Resource source={source}>{data => {
    const rows = data.sessionRows.filter(session => {
      const course = data.courseById[session.courseId]
      return (!courseId || courseId === session.courseId) && (!status || (status === 'completed') === Boolean(session.endedAt))
        && matches(query, session.title, course?.code, course?.title)
    })
    return <>
      <PageIntro title="Attendance records" description="Review session check-ins, see individual rosters and download records.">
        <Button variant="secondary" icon={ArrowDownToLine} disabled={!rows.length} onClick={() => reportService.sessions(rows, data.courseById)}>Export CSV</Button>
      </PageIntro>
      <Panel>
        <div className="table-toolbar">
          <SearchField value={query} onChange={setQuery} placeholder="Search sessions…" />
          <CourseFilter data={data} value={courseId} onChange={setCourseId} />
          <SelectField className="filter" label="Status" value={status} onChange={event => setStatus(event.target.value)}>
            <option value="">All statuses</option><option value="open">Open</option><option value="completed">Completed</option>
          </SelectField>
        </div>
        <SessionsTable rows={rows} courses={data.courseById} linkBase="/faculty/records" />
        <div className="table-footer">{rows.length} {rows.length === 1 ? 'session' : 'sessions'}</div>
      </Panel>
    </>
  }}</Resource>
}

export function FacultyRecordDetail() {
  const source = useWorkspace()
  const { id } = useParams()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  return <Resource source={source}>{data => {
    const session = data.sessionRows.find(row => row.id === id)
    if (!session) return <Empty title="Session unavailable"><Button to="/faculty/records">Back to records</Button></Empty>
    const course = data.courseById[session.courseId]
    const roster = data.sessionRoster(session)
    const rows = roster.filter(row => (!status || status === row.status) && matches(query, row.student.name, row.student.reference))
    return <>
      <Link className="text-link back-link" to="/faculty/records"><ArrowLeft size={15} /> Attendance records</Link>
      <PageIntro title={session.title} meta={`${course.code} · ${course.title}`}
        description={`${dateLabel(session.startedAt)} at ${timeLabel(session.startedAt)} · ${session.endedAt ? 'Completed' : 'Open'}`}>
        {!session.endedAt && <Button to={`/faculty/sessions/${id}`} icon={ScanLine}>Open QR code</Button>}
        <Button icon={ArrowDownToLine} variant="secondary" disabled={!rows.length}
          onClick={() => reportService.sessionRoster(course, session, rows)}>Export roster</Button>
      </PageIntro>
      <MetricStrip items={[
        { label: 'Students on roster', value: session.total, icon: UsersRound },
        { label: 'Checked in', value: session.present, icon: ClipboardList, tone: 'green' },
        { label: session.endedAt ? 'Absent' : 'Pending', value: session.total - session.present, icon: CalendarDays, tone: 'gold' },
        { label: 'Attendance', value: percent(session.rate), icon: ChartNoAxesCombined },
      ]} />
      <Panel>
        <div className="table-toolbar">
          <SearchField value={query} onChange={setQuery} placeholder="Search students…" />
          <SelectField className="filter" label="Check-in status" value={status} onChange={event => setStatus(event.target.value)}>
            <option value="">All statuses</option><option>Present</option><option>{session.endedAt ? 'Absent' : 'Pending'}</option>
          </SelectField>
        </div>
        <DataTable caption="Session roster" rows={rows} columns={[
          { key: 'student', label: 'Student', render: row => <NameCell user={row.student} /> },
          { key: 'status', label: 'Status', render: row => <StatusBadge status={row.status} /> },
          { key: 'time', label: 'Check-in time', render: row => row.record ? timeLabel(row.record.markedAt) : '—' },
          { key: 'method', label: 'Method', render: row => row.record?.method === 'qr' ? 'QR scan' : row.record ? 'Session code' : '—' },
        ]} />
      </Panel>
    </>
  }}</Resource>
}

export function FacultyAnalytics() {
  const source = useWorkspace()
  const [params, setParams] = useSearchParams()
  const [courseId, setCourseId] = useState('')
  const [weeks, setWeeks] = useState(6)
  const [query, setQuery] = useState('')
  const risk = params.get('risk') === 'low'

  return <Resource source={source}>{data => {
    const sessions = data.completed.filter(row => !courseId || row.courseId === courseId)
    const students = data.studentRows(courseId)
    const low = students.filter(row => row.rate !== null && row.rate < appConfig.attendanceThreshold)
    const rows = (risk ? low : students).filter(row => matches(query, row.student.name, row.student.reference))
      .sort((a, b) => (a.rate ?? 101) - (b.rate ?? 101))
    return <>
      <PageIntro title="Attendance analytics" description="Track class participation and identify students who may need a follow-up.">
        <Button variant="secondary" icon={ArrowDownToLine} disabled={!rows.length} onClick={() => reportService.students(rows)}>Export CSV</Button>
      </PageIntro>
      <div className="section-filters">
        <CourseFilter data={data} value={courseId} onChange={setCourseId} />
        <SelectField className="filter" label="Trend range" value={weeks} onChange={event => setWeeks(Number(event.target.value))}>
          <option value={4}>Last 4 weeks</option><option value={6}>Last 6 weeks</option><option value={8}>Last 8 weeks</option>
        </SelectField>
      </div>
      <MetricStrip items={[
        { label: 'Average attendance', value: percent(summarize(sessions).rate), icon: ChartNoAxesCombined, tone: 'green' },
        { label: 'Completed sessions', value: sessions.length, icon: CalendarDays, tone: 'gold' },
        { label: 'Enrolled students', value: students.length, icon: UsersRound },
        { label: `Below ${appConfig.attendanceThreshold}%`, value: low.length, icon: ClipboardList, tone: 'red' },
      ]} />
      <TrendPanel rows={sessions} weeks={weeks} />
      <Panel className="spaced-panel" title="Student attendance" description={`Below ${appConfig.attendanceThreshold}% is flagged for follow-up.`}>
        <div className="table-toolbar">
          <SearchField value={query} onChange={setQuery} placeholder="Search students…" />
          <label className="check-filter"><input type="checkbox" checked={risk} onChange={event => setParams(event.target.checked ? { risk: 'low' } : {}, { replace: true })} />
            Below {appConfig.attendanceThreshold}% only
          </label>
        </div>
        <DataTable caption="Student attendance rates" rows={rows} columns={[
          { key: 'student', label: 'Student', render: row => <NameCell user={row.student} /> },
          { key: 'present', label: 'Present' }, { key: 'total', label: 'Sessions' },
          { key: 'rate', label: 'Attendance', render: row => <Progress value={row.rate} /> },
        ]} />
      </Panel>
    </>
  }}</Resource>
}
