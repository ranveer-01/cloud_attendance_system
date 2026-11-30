import { ArrowRight, BookOpen, ChevronRight } from 'rollcall-icons'
import { Link } from 'react-router-dom'
import AttendanceChart from 'rollcall-chart'
import { appConfig } from '../config/appConfig.js'
import { attendanceTrend, summarize } from '../utils/attendance.js'
import { dateLabel, number, percent, timeLabel } from '../utils/format.js'
import { Avatar, DataTable, Empty, Panel, StatusBadge } from './ui.jsx'

export function MetricStrip({ items, className = '' }) {
  return <div className={`metric-strip ${className}`}>{items.map(({ label, value, detail, icon: Icon, tone }) =>
    <div key={label} className="metric">
      <div className="metric-label"><span className={`metric-icon ${tone || ''}`}><Icon size={17} strokeWidth={1.75} /></span>{label}</div>
      <strong>{typeof value === 'number' ? number(value) : value}</strong>
      {detail && <span className="metric-detail">{detail}</span>}
    </div>
  )}</div>
}

export function Progress({ value }) {
  const low = value !== null && value < appConfig.attendanceThreshold
  return <div className={`rate-progress ${low ? 'rate-low' : ''}`}>
    <div className="progress-track" role="meter" aria-label="Attendance rate" aria-valuemin={0}
      aria-valuemax={100} aria-valuenow={value ?? 0} aria-valuetext={value === null ? 'No sessions yet' : percent(value)}>
      <i style={{ width: `${value ?? 0}%` }} />
    </div>
    <strong>{percent(value)}</strong>
  </div>
}

export function TrendPanel({ rows, weeks = 6, action }) {
  const summary = summarize(rows)
  return <Panel className="trend-panel" title="Attendance trend" description={`Weekly check-ins across the last ${weeks} weeks`} action={action}>
    {rows.length ? <div className="trend-content">
      <div className="trend-stat"><strong>{percent(summary.rate)}</strong><span>Average attendance</span></div>
      <AttendanceChart points={attendanceTrend(rows, weeks)} />
    </div> : <Empty title="No attendance to chart" description="Completed attendance sessions will appear here." />}
  </Panel>
}

export function NameCell({ user, detail }) {
  return <div className="name-cell"><Avatar name={user.name} tone={user.role} />
    <span><strong>{user.name}</strong><small>{detail ?? user.reference}</small></span>
  </div>
}

export function CourseCell({ course, to }) {
  if (!course) return '—'
  const content = <><strong>{course.title}</strong><small>{course.code} · {course.section}</small></>
  return <div className="course-cell"><span className="course-symbol"><BookOpen size={18} /></span>
    {to ? <Link className="cell-stack" to={to}>{content}</Link> : <span className="cell-stack">{content}</span>}
  </div>
}

export function SessionsTable({ rows, courses, linkBase, compact = false }) {
  const columns = [
    { key: 'course', label: 'Course', render: row => <CourseCell course={courses[row.courseId]} /> },
    { key: 'title', label: 'Session', render: row => <strong className="cell-emphasis">{row.title}</strong> },
    { key: 'startedAt', label: 'Date', render: row => dateLabel(row.startedAt) },
    { key: 'rate', label: 'Check-ins', render: row => <span className="ratio">{row.present}<small> / {row.total}</small></span> },
    { key: 'status', label: 'Status', render: row => <StatusBadge status={row.endedAt ? 'Completed' : 'Open'} /> },
  ]
  if (linkBase) columns.push({
    key: 'details', label: <span className="sr-only">Details</span>, className: 'table-end',
    render: row => <Link className="icon-button" aria-label={`View ${row.title} for ${courses[row.courseId]?.title}`} to={`${linkBase}/${row.id}`}><ChevronRight size={17} /></Link>,
  })
  return <DataTable columns={compact ? columns.filter(column => column.key !== 'title') : columns}
    rows={rows} caption="Attendance sessions" empty="No sessions found" description="Start an attendance session or adjust your filters." />
}

export function HistoryTable({ rows, courses, compact = false }) {
  const columns = [
    { key: 'course', label: 'Course', render: row => <CourseCell course={courses[row.courseId]} /> },
    { key: 'title', label: 'Session' },
    { key: 'startedAt', label: 'Class date', render: row => dateLabel(row.startedAt) },
    { key: 'time', label: 'Check-in', render: row => row.record ? timeLabel(row.record.markedAt) : '—' },
    { key: 'status', label: 'Status', render: row => <StatusBadge status={row.status} /> },
    { key: 'details', label: <span className="sr-only">Details</span>, className: 'table-end',
      render: row => <Link className="icon-button" aria-label={`View ${row.title} attendance`} to={`/student/history/${row.id}`}><ChevronRight size={17} /></Link> },
  ]
  return <DataTable columns={compact ? columns.filter(column => !['title', 'time'].includes(column.key)) : columns}
    rows={rows} caption="Attendance history" empty="No attendance records found" description="Your class attendance will appear here after a session." />
}

export function DetailLink({ to, children }) {
  return <Link className="text-link" to={to}>{children}<ArrowRight size={15} /></Link>
}
