import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Check, Clock3, Copy, QrCode, RefreshCw, ScanLine, Square, UsersRound } from 'rollcall-icons'
import QrImage from 'rollcall-qr'
import { DetailLink } from '../../components/attendance.jsx'
import { ConfirmDialog } from '../../components/editors.jsx'
import { Alert, Badge, Button, Empty, PageIntro, Panel, Resource, SelectField, TextField } from '../../components/ui.jsx'
import { appConfig } from '../../config/appConfig.js'
import { useApp } from '../../context/AppContext.jsx'
import { useAction } from '../../hooks/useAction.js'
import { useWorkspace } from '../../hooks/useWorkspace.js'
import { sessionService } from '../../services/sessionService.js'
import { dateLabel, timeLabel } from '../../utils/format.js'

export function CreateSession() {
  const source = useWorkspace()
  const [params] = useSearchParams()
  const { user } = useApp()
  const navigate = useNavigate()
  const [courseId, setCourseId] = useState(params.get('course') ?? '')
  const [title, setTitle] = useState('')
  const action = useAction()

  return <Resource source={source}>{data => {
    const live = data.sessionRows.find(session => !session.endedAt && session.facultyId === user.id)
    const course = data.activeCourses.find(row => row.id === courseId)
    const enrolled = data.activeEnrollments.filter(row => row.courseId === course?.id).length

    async function start(event) {
      event.preventDefault()
      const completed = await action.run(() => sessionService.start(user, { courseId, title }), 'Attendance session started.')
      if (completed) navigate(`/faculty/sessions/${completed.result.id}`)
    }

    return <>
      <PageIntro title="Start attendance" description="Choose a course and open a one-minute QR check-in window." />
      {live ? <Panel className="detail-panel"><Empty icon={QrCode} title="You already have an open session"
        description={`${data.courseById[live.courseId]?.title} · ${live.title}`}>
        <Button to={`/faculty/sessions/${live.id}`} icon={ScanLine}>Return to session</Button>
      </Empty></Panel> : <div className="task-grid">
        <Panel title="Session information">
          <form className="form-stack profile-form" onSubmit={start}>
            <Alert>{action.error}</Alert>
            <SelectField label="Course" value={course?.id ?? ''} required onChange={event => setCourseId(event.target.value)}>
              <option value="">Select an active course</option>
              {data.activeCourses.map(row => <option key={row.id} value={row.id}>{row.code} · {row.title} ({row.section})</option>)}
            </SelectField>
            <TextField label="Session title" value={title} maxLength={80} required onChange={event => setTitle(event.target.value)}
              placeholder="e.g. Lecture 11 — Virtualization" />
            {course && <div className="roster-hint"><UsersRound size={17} /> {enrolled} {enrolled === 1 ? 'student' : 'students'} on the roster</div>}
            {!data.activeCourses.length && <Alert tone="info">Add an active course with students before starting attendance.</Alert>}
            <Button type="submit" icon={ScanLine} disabled={action.busy || !enrolled}>Start attendance</Button>
          </form>
        </Panel>
        <Panel title="During the session" className="task-note">
          <ol className="steps">
            <li><span><QrCode size={18} /></span><div><strong>Show the QR code</strong><p>Students scan it or enter the session code in their workspace.</p></div></li>
            <li><span><Clock3 size={18} /></span><div><strong>Refresh when needed</strong><p>Each QR code is valid for {appConfig.qrDurationSeconds} seconds.</p></div></li>
            <li><span><Check size={18} /></span><div><strong>End the session</strong><p>The final roster appears in attendance records.</p></div></li>
          </ol>
        </Panel>
      </div>}
    </>
  }}</Resource>
}

function SessionDisplay({ data, session }) {
  const { user, notify } = useApp()
  const [now, setNow] = useState(Date.now)
  const [confirm, setConfirm] = useState(false)
  const action = useAction()
  const course = data.courseById[session.courseId]
  const remaining = session.endedAt ? 0 : Math.max(0, Math.ceil((Date.parse(session.expiresAt) - now) / 1000))

  useEffect(() => {
    if (session.endedAt) return
    const update = () => setNow(Date.now())
    update()
    const timer = setInterval(update, 250)
    return () => clearInterval(timer)
  }, [session.expiresAt, session.endedAt])

  async function copy() {
    try {
      await navigator.clipboard.writeText(session.token)
      notify('Session code copied.')
    } catch {
      notify('Clipboard access is unavailable. Select and copy the session code.', 'error')
    }
  }

  const active = remaining > 0 && session.token
  return <>
    <Link className="text-link back-link" to="/faculty/records"><ArrowLeft size={15} /> Attendance records</Link>
    <PageIntro title={session.title} meta={`${course.code} · ${course.title}`}
      description={`Started ${dateLabel(session.startedAt)} at ${timeLabel(session.startedAt)}`}>
      {!session.endedAt && <Button icon={Square} variant="secondary" onClick={() => setConfirm(true)}>End session</Button>}
      <Button to={`/faculty/records/${session.id}`} variant={session.endedAt ? 'primary' : 'secondary'} icon={UsersRound}>View roster</Button>
    </PageIntro>
    <div className="task-grid session-grid">
      <Panel className="qr-panel" title="Attendance QR" description="Share this screen with your class.">
        <Alert>{action.error}</Alert>
        <div className="qr-body">
          <div className="qr-status" aria-live="polite"><Badge tone={active ? 'green' : 'gray'}>
            {session.endedAt ? 'Session completed' : active ? 'QR code active' : 'QR code expired'}
          </Badge></div>
          {active ? <>
            <div className="qr-frame"><QrImage value={session.token} size={224} /></div>
            <div className="qr-timer"><Clock3 size={17} /><strong>{`${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`}</strong><span>remaining</span></div>
            <div className="countdown-track"><i style={{ width: `${Math.min(100, remaining * 100 / appConfig.qrDurationSeconds)}%` }} /></div>
            <div className="session-token"><span>Session code</span><code>{session.token}</code>
              <button type="button" className="icon-button" aria-label="Copy session code" onClick={copy}><Copy size={16} /></button></div>
          </> : <Empty icon={session.endedAt ? Check : Clock3} title={session.endedAt ? 'Attendance saved' : 'This code has timed out'}
            description={session.endedAt ? 'The roster is now available in attendance records.' : 'Generate a fresh code to let more students check in.'} />}
          {!session.endedAt && <Button icon={RefreshCw} variant="secondary" disabled={action.busy}
            onClick={() => action.run(() => sessionService.renew(user, session.id), 'New QR code generated.')}>Generate new QR code</Button>}
        </div>
      </Panel>
      <Panel className="task-note checkin-panel" title="Class check-ins" description={session.endedAt ? 'Final attendance count' : 'Updates as students confirm attendance'}>
        <div className="checkin-count"><strong>{session.present}</strong><span> / {session.total}</span><p>students checked in</p></div>
        <div className="checkin-breakdown"><span>{session.endedAt ? 'Absent' : 'Awaiting check-in'}</span><strong>{session.total - session.present}</strong></div>
        <div className="checkin-link"><DetailLink to={`/faculty/records/${session.id}`}>Full session roster</DetailLink></div>
      </Panel>
    </div>
    {confirm && <ConfirmDialog title="End attendance session?"
      description="The QR code will close and students without a check-in will be marked absent."
      label="End session" onConfirm={() => sessionService.end(user, session.id)} onClose={() => setConfirm(false)}
      success="Attendance session ended." />}
  </>
}

export function SessionQr() {
  const { id } = useParams()
  const { user } = useApp()
  const source = useWorkspace()
  return <Resource source={source}>{data => {
    const session = data.sessionRows.find(row => row.id === id && row.facultyId === user.id)
    return session ? <SessionDisplay key={id} data={data} session={session} /> : <Empty title="Session unavailable">
      <Button to="/faculty/sessions/new" variant="secondary">Start attendance</Button>
    </Empty>
  }}</Resource>
}
