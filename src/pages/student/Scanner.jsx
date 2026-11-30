import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Camera, Check, QrCode, ScanLine, Square } from 'rollcall-icons'
import { startDecoder } from 'rollcall-decoder'
import { Alert, Badge, Button, PageIntro, Panel, TextField } from '../../components/ui.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { useAction } from '../../hooks/useAction.js'
import { attendanceService } from '../../services/attendanceService.js'
import { dateLabel, timeLabel } from '../../utils/format.js'

function CameraScanner({ enabled, onScan, onError, onReady }) {
  const video = useRef(null)
  const callbacks = useRef({ onScan, onError, onReady })
  callbacks.current = { onScan, onError, onReady }

  useEffect(() => {
    if (!enabled) return
    let shutdown
    let active = true
    let scanned = false
    startDecoder(video.current, value => {
      if (active && !scanned) {
        scanned = true
        callbacks.current.onScan(value)
      }
    }).then(stop => {
      if (!active) stop()
      else { shutdown = stop; callbacks.current.onReady() }
    }).catch(error => {
      if (active) callbacks.current.onError(error)
    })
    return () => { active = false; shutdown?.() }
  }, [enabled])

  return <video ref={video} muted playsInline className={enabled ? 'camera-video visible' : 'camera-video'} aria-hidden="true" />
}

function cameraMessage(error) {
  if (error?.name === 'NotAllowedError' || /denied|permission/i.test(String(error))) {
    return 'Camera access was denied. Allow camera access in your browser or enter the session code.'
  }
  if (error?.name === 'NotFoundError' || /camera not found/i.test(String(error))) {
    return 'No camera was found. Enter the session code to continue.'
  }
  if (/session code/.test(error?.message ?? '')) return error.message
  return 'The camera could not start. Try again or enter the session code.'
}

export default function Scanner() {
  const { user } = useApp()
  const [code, setCode] = useState('')
  const [camera, setCamera] = useState('off')
  const [cameraError, setCameraError] = useState('')
  const [preview, setPreview] = useState(null)
  const [record, setRecord] = useState(null)
  const action = useAction()

  async function checkCode(value, method) {
    setCamera('off')
    setCode(value)
    const completed = await action.run(() => attendanceService.preview(user, value), '', { changesData: false })
    if (completed) setPreview({ ...completed.result, code: value, method })
  }

  async function confirm() {
    const completed = await action.run(() => attendanceService.confirm(user, { code: preview.code, method: preview.method }),
      'Attendance confirmed.')
    if (completed) setRecord(completed.result)
  }

  function reset() {
    action.clear()
    setCode('')
    setPreview(null)
    setRecord(null)
    setCameraError('')
  }

  return <>
    <PageIntro title="Scan QR code" description="Check in with the QR code or session code shared by your instructor." />
    <div className="task-grid scanner-grid">
      <Panel title="Camera scanner" description="Position the attendance QR code in the frame.">
        <div className="scanner-content">
          <div className="camera-frame">
            <CameraScanner enabled={camera !== 'off'} onScan={value => checkCode(value, 'qr')}
              onReady={() => setCamera('on')} onError={error => { setCamera('off'); setCameraError(cameraMessage(error)) }} />
            <div className="camera-target" aria-hidden="true"><i /><i /><i /><i />{camera !== 'on' && <ScanLine size={47} strokeWidth={1.25} />}</div>
            {camera === 'on' && <span className="camera-live"><i /> Camera on</span>}
          </div>
          <Alert>{cameraError}</Alert>
          {camera === 'off' ? <Button icon={Camera} disabled={Boolean(preview) || action.busy} onClick={() => {
            setCameraError(''); action.clear(); setCamera('starting')
          }}>Enable camera</Button> : <Button icon={Square} variant="secondary" onClick={() => setCamera('off')}>
            {camera === 'starting' ? 'Cancel camera request' : 'Stop camera'}
          </Button>}
        </div>
      </Panel>
      <Panel className="task-note scanner-side" title={record ? 'Attendance recorded' : preview ? 'Confirm attendance' : 'Enter a session code'}
        description={!preview ? 'Use the code shown beneath your instructor’s QR code.' : undefined}>
        {record ? <div className="scanner-form">
          <div className="confirmation-mark"><Check size={27} /></div>
          <p><strong>{preview.course}</strong><br />{preview.title} · {timeLabel(record.markedAt)}</p>
          <Button to={`/student/history/${record.sessionId}`} icon={ArrowRight}>View attendance record</Button>
          <button className="plain-button" onClick={reset}>Check in to another class</button>
        </div> : preview ? <div className="scanner-form">
          <Alert>{action.error}</Alert>
          <Badge tone="blue">{preview.courseCode}</Badge><h3>{preview.course}</h3>
          <p>{preview.title} · {dateLabel(preview.startedAt)} at {timeLabel(preview.startedAt)}</p>
          <Button icon={Check} onClick={confirm} disabled={action.busy}>Confirm attendance</Button>
          <button className="plain-button" onClick={reset} disabled={action.busy}>Use a different code</button>
        </div> : <form className="form-stack scanner-form" onSubmit={event => {
          event.preventDefault()
          checkCode(code, 'manual')
        }}>
          <Alert>{action.error}</Alert>
          <TextField label="Session code" value={code} required maxLength={32} autoComplete="off"
            autoCapitalize="characters" spellCheck={false} placeholder="RC-XXXXX-XXXXX"
            onChange={event => setCode(event.target.value.toUpperCase())} />
          <Button type="submit" icon={QrCode} disabled={action.busy}>Check session code</Button>
        </form>}
      </Panel>
    </div>
    <div className="spaced-panel"><Alert tone="info">Local demo. For a faculty-to-student test, open both workspaces in separate tabs of the same browser profile.</Alert></div>
  </>
}
