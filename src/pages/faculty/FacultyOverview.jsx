import { ArrowUpRight, BookOpen, CalendarDays, ChartNoAxesCombined, QrCode, ScanLine, UsersRound } from 'rollcall-icons'
import { Link } from 'react-router-dom'
import { DetailLink, MetricStrip, SessionsTable, TrendPanel } from '../../components/attendance.jsx'
import { Badge, Button, PageIntro, Panel, Resource } from '../../components/ui.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { useWorkspace } from '../../hooks/useWorkspace.js'
import { appConfig } from '../../config/appConfig.js'
import { summarize } from '../../utils/attendance.js'
import { percent } from '../../utils/format.js'

export default function FacultyOverview() {
  const source = useWorkspace()
  const { user } = useApp()
  return <Resource source={source}>{data => {
    const overall = summarize(data.completed)
    const live = data.sessionRows.find(row => !row.endedAt && row.facultyId === user.id)
    const low = data.studentRows().filter(row => row.rate !== null && row.rate < appConfig.attendanceThreshold).length
    const studentIds = new Set(data.activeEnrollments.map(row => row.studentId))
    const greeting = user.name.startsWith('Dr.') ? `Dr. ${user.name.split(' ').at(-1)}` : user.name.split(' ')[0]
    return <>
      <PageIntro title={`Welcome, ${greeting}`} description="Here’s what’s happening across your courses." meta="Faculty overview">
        <Button icon={ScanLine} to={live ? `/faculty/sessions/${live.id}` : '/faculty/sessions/new'}>{live ? 'Open session' : 'Start attendance'}</Button>
      </PageIntro>
      <MetricStrip items={[
        { label: 'Courses', value: data.activeCourses.length, detail: 'Active courses', icon: BookOpen },
        { label: 'Enrolled students', value: studentIds.size, detail: 'Across your courses', icon: UsersRound, tone: 'purple' },
        { label: 'Sessions conducted', value: data.completed.length, detail: 'Completed sessions', icon: CalendarDays, tone: 'gold' },
        { label: 'Average attendance', value: percent(overall.rate), detail: 'Across completed sessions', icon: ChartNoAxesCombined, tone: 'green' },
      ]} />
      <div className="overview-grid">
        <TrendPanel rows={data.completed} action={<DetailLink to="/faculty/analytics">Analytics</DetailLink>} />
        <section className="quick-panel">
          <div className="quick-bg" aria-hidden="true" />
          <span className="quick-icon"><QrCode size={23} strokeWidth={1.65} /></span>
          {live && <Badge tone="green">Session open</Badge>}
          <h2>{live ? 'Attendance is open' : 'Take class attendance'}</h2>
          <p>{live ? `${data.courseById[live.courseId]?.title} · ${live.title}` : 'Open a session and share a one-minute QR code with your class.'}</p>
          <Button variant="light" to={live ? `/faculty/sessions/${live.id}` : '/faculty/sessions/new'} icon={ArrowUpRight}>{live ? 'Return to session' : 'Open a session'}</Button>
        </section>
      </div>
      <Panel title="Recent attendance" description="The latest sessions across your courses"
        action={<DetailLink to="/faculty/records">View records</DetailLink>}>
        <SessionsTable rows={data.sessionRows.slice(0, 5)} courses={data.courseById} linkBase="/faculty/records" />
      </Panel>
      {low > 0 && <Link to="/faculty/analytics?risk=low" className="followup-link">
        <UsersRound size={18} /><strong>{low} {low === 1 ? 'student' : 'students'} below {appConfig.attendanceThreshold}% attendance</strong><ArrowUpRight size={17} />
      </Link>}
    </>
  }}</Resource>
}
