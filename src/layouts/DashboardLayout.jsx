import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Activity, BookOpen, Building2, CalendarDays, ChartNoAxesCombined, ChevronDown, ChevronRight,
  ClipboardList, GraduationCap, LayoutDashboard, ListChecks, LogOut, Menu,
  ScanLine, ShieldCheck, UserRound, UsersRound, X,
} from 'rollcall-icons'
import { Avatar, Brand } from '../components/ui.jsx'
import { appConfig } from '../config/appConfig.js'
import { useApp } from '../context/AppContext.jsx'
import { dateLabel, roleName } from '../utils/format.js'

const nav = {
  faculty: {
    Workspace: [['', 'Overview', LayoutDashboard], ['courses', 'My courses', BookOpen], ['students', 'Students', UsersRound]],
    Attendance: [['sessions/new', 'Start attendance', ScanLine], ['records', 'Attendance records', ClipboardList], ['analytics', 'Analytics', ChartNoAxesCombined]],
  },
  student: {
    Workspace: [['', 'Overview', LayoutDashboard], ['courses', 'My courses', BookOpen]],
    Attendance: [['scanner', 'Scan QR code', ScanLine], ['history', 'Attendance history', ClipboardList]],
  },
  admin: {
    Workspace: [['', 'Overview', LayoutDashboard], ['system', 'System overview', Activity]],
    Management: [['students', 'Students', GraduationCap], ['faculty', 'Faculty', UsersRound], ['courses', 'Courses', BookOpen],
      ['enrollments', 'Enrollments', ListChecks], ['accounts', 'User accounts', ShieldCheck]],
  },
}

export default function DashboardLayout() {
  const { user, logout } = useApp()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [drawer, setDrawer] = useState(false)
  const account = useRef(null)
  const navButton = useRef(null)
  const closeButton = useRef(null)
  const root = `/${user.role}`
  const groups = Object.entries(nav[user.role])
  const links = groups.flatMap(([, section]) => section)
  const profile = pathname === `${root}/profile`
  const route = pathname.slice(root.length + 1)
  const page = (profile && 'My profile') || links.find(([path]) => path && (route === path || route.startsWith(`${path}/`)))?.[1]
    || (route.startsWith('sessions/') && 'Attendance session') || 'Overview'

  useEffect(() => {
    if (account.current) account.current.open = false
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    document.title = `${page} · Rollcall`
    return () => { document.title = 'Rollcall · University Attendance' }
  }, [page])

  useEffect(() => {
    if (drawer) closeButton.current?.focus()
  }, [drawer])

  useEffect(() => {
    function close(event) {
      if (event.type === 'keydown' && event.key === 'Escape') {
        if (drawer) { setDrawer(false); navButton.current?.focus() }
        if (account.current) account.current.open = false
      }
      if (event.type === 'pointerdown' && !account.current?.contains(event.target) && account.current) account.current.open = false
    }
    window.addEventListener('keydown', close)
    window.addEventListener('pointerdown', close)
    return () => {
      window.removeEventListener('keydown', close)
      window.removeEventListener('pointerdown', close)
    }
  }, [drawer])

  async function signOut() {
    await logout()
    navigate('/login')
  }

  return <div className={`app-shell role-${user.role}`}>
    <a className="skip-link" href="#main-content">Skip to content</a>
    {drawer && <button type="button" tabIndex={-1} className="nav-backdrop" aria-label="Close navigation" onClick={() => setDrawer(false)} />}
    <aside id="workspace-navigation" className={`sidebar ${drawer ? 'sidebar-open' : ''}`}>
      <div className="sidebar-brand"><Brand to={root} subtitle="UNIVERSITY ATTENDANCE" />
        <button ref={closeButton} className="icon-button mobile-close" aria-label="Close navigation" onClick={() => { setDrawer(false); navButton.current?.focus() }}><X size={20} /></button>
      </div>
      <div className="sidebar-campus">
        <span><Building2 size={19} /></span><div><strong>{appConfig.institution}</strong><small>{roleName[user.role]} workspace</small></div>
      </div>
      <nav aria-label="Workspace navigation">
        {groups.map(([title, items]) => <div className="nav-group" key={title}>
          <p>{title}</p>
          {items.map(([path, label, Icon]) =>
            <NavLink key={label} end={!path} to={path ? `${root}/${path}` : root} onClick={() => setDrawer(false)}
              className={({ isActive }) => `nav-link ${isActive || (path === 'sessions/new' && /^sessions\/(?!new$)/.test(route)) ? 'active' : ''}`}>
              <Icon size={18} strokeWidth={1.75} /><span>{label}</span>
            </NavLink>)}
        </div>)}
      </nav>
      <footer className="sidebar-footer">
        <NavLink to={`${root}/profile`} onClick={() => setDrawer(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <UserRound size={18} />My profile
        </NavLink>
        {appConfig.dataProvider === 'LOCAL' && <div className="sidebar-demo"><i /> Local demo</div>}
      </footer>
    </aside>
    <div className="workspace-main">
      <header className="topbar">
        <div className="topbar-left">
          <button ref={navButton} className="icon-button mobile-menu" aria-label="Open navigation" aria-expanded={drawer}
            aria-controls="workspace-navigation" onClick={() => setDrawer(!drawer)}><Menu size={23} /></button>
          <div className="breadcrumb"><Link to={root}>{roleName[user.role]}</Link><ChevronRight size={13} /><span>{page}</span></div>
        </div>
        <div className="topbar-right">
          <div className="topbar-date"><CalendarDays size={15} />{dateLabel(new Date(), { weekday: 'short', day: 'numeric', month: 'short' })}</div>
          <details className="account-menu" ref={account}>
            <summary>
              <Avatar name={user.name} tone={user.role} /><span className="account-name"><strong>{user.name}</strong><small>{roleName[user.role]}</small></span><ChevronDown size={14} />
            </summary>
            <div className="account-dropdown">
              <Link to={`${root}/profile`} onClick={() => { account.current.open = false }}><UserRound size={16} /> My profile</Link>
              <Link to="/login" onClick={() => { account.current.open = false }}><UsersRound size={16} /> Switch account</Link>
              <button onClick={signOut}><LogOut size={16} /> Sign out</button>
            </div>
          </details>
        </div>
      </header>
      <main id="main-content" className="workspace-content"><Outlet /></main>
    </div>
  </div>
}
