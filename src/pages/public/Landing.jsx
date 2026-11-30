import { useState } from 'react'
import { ArrowRight, ArrowUpRight, BookOpen, Check, GraduationCap, QrCode, ScanLine, ShieldCheck } from 'rollcall-icons'
import { Link } from 'react-router-dom'
import QrImage from 'rollcall-qr'
import { Brand, Button } from '../../components/ui.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { appConfig } from '../../config/appConfig.js'

const roles = [
  { role: 'faculty', title: 'Faculty', description: 'Start a QR session, review your classes and spot students who need support.', icon: BookOpen },
  { role: 'student', title: 'Students', description: 'Scan to check in and see how your attendance is tracking in each course.', icon: GraduationCap },
  { role: 'admin', title: 'Administrators', description: 'Manage accounts, courses and enrollments from one university workspace.', icon: ShieldCheck },
]

function AttendancePreview() {
  const [studentView, setStudentView] = useState(false)
  return <div className="preview-stage">
    <div className="preview-grid" aria-hidden="true" />
    <div className="preview-window">
      <div className="preview-top">
        <span aria-hidden="true"><i /><i /><i /></span><span>Rollcall preview</span>
        <div className="preview-toggle" aria-label="Preview workspace">
          <button type="button" aria-pressed={!studentView} onClick={() => setStudentView(false)}>Faculty</button>
          <button type="button" aria-pressed={studentView} onClick={() => setStudentView(true)}>Student</button>
        </div>
      </div>
      <div className="preview-content">
        <div className="preview-sidebar" aria-hidden="true"><span className="preview-brand"><ScanLine size={19} /></span><BookOpen size={17} /><QrCode size={17} /><GraduationCap size={17} /></div>
        <div className="preview-main">
          <span className="preview-label">{studentView ? 'STUDENT WORKSPACE' : 'FACULTY WORKSPACE'}</span>
          <h2>{studentView ? 'Class check-in' : 'Attendance session'}</h2>
          <div className="preview-session">
            <div className="preview-session-info">
              <span><i /> {studentView ? 'Session found' : 'QR check-in'}</span>
              <strong>{studentView ? 'Confirm attendance' : 'Scan to check in'}</strong>
              <div className="preview-line" aria-hidden="true" /><div className="preview-line short" aria-hidden="true" />
            </div>
            <div className="preview-qr" aria-hidden="true">
              {studentView ? <div className="preview-scan"><ScanLine size={34} /></div> : <QrImage value="ROLLCALL-PREVIEW" size={112} />}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="preview-check" aria-hidden="true"><span><Check size={20} strokeWidth={2.4} /></span><div><strong>Attendance recorded</strong><small>Student check-in</small></div></div>
  </div>
}

export default function Landing() {
  const { user } = useApp()
  return <div className="landing">
    <header className="public-header"><div className="public-width public-nav">
      <Brand />
      <nav aria-label="Main navigation">
        <a href="#workspaces">Workspaces</a>
        <Link to={user ? `/${user.role}` : '/login'}>{user ? 'Dashboard' : 'Sign in'}</Link>
        <Button to={user ? `/${user.role}` : '/login'} icon={ArrowUpRight}>Open workspace</Button>
      </nav>
    </div></header>
    <main className="public-width">
      <section className="landing-hero">
        <div className="landing-copy">
          <p className="eyebrow"><span /> {appConfig.institution} · UCS531</p>
          <h1>University<br className="hero-break" /> attendance,<br className="hero-break" /> <em>in sync.</em></h1>
          <p className="hero-description">Run QR check-ins, follow attendance across courses and manage university records in one workspace.</p>
          <div className="hero-actions">
            <Button to="/login" icon={ArrowRight}>Explore the demo</Button>
            <a className="text-link" href="#workspaces">View workspaces</a>
          </div>
        </div>
        <AttendancePreview />
      </section>
      <section className="workspaces-section" id="workspaces" aria-labelledby="workspaces-heading">
        <header><h2 id="workspaces-heading">Find your workspace</h2><p>Choose a role to try Rollcall with a demo account.</p></header>
        <div className="workspace-links">
          {roles.map(({ role, title, description, icon: Icon }) =>
            <Link className="workspace-link" key={role} to={`/login?role=${role}`}>
              <span className={`workspace-icon ${role}`}><Icon size={22} strokeWidth={1.75} /></span>
              <div><h3>{title}</h3><p>{description}</p></div><ArrowUpRight size={18} />
            </Link>)}
        </div>
      </section>
    </main>
    <footer className="public-footer"><div className="public-width"><span>Rollcall · {appConfig.institution}</span><span>Cloud Computing · UCS531</span></div></footer>
  </div>
}
