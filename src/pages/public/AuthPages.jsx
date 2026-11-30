import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, Eye, EyeOff, GraduationCap, ShieldCheck } from 'rollcall-icons'
import { Alert, Brand, Button, TextField } from '../../components/ui.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { useAction } from '../../hooks/useAction.js'
import { authService } from '../../services/authService.js'
import { roleName } from '../../utils/format.js'

const icons = { faculty: BookOpen, student: GraduationCap, admin: ShieldCheck }

function AuthFrame({ title, description, children }) {
  return <div className="auth-page">
    <header className="public-header"><div className="public-width public-nav"><Brand />
      <Link className="text-link" to="/"><ArrowLeft size={15} /> Back to home</Link>
    </div></header>
    <main className="auth-main">
      <aside className="auth-aside">
        <div className="auth-aside-mark"><img src="/rollcall.svg" alt="" /></div>
        <div><p>THAPAR UNIVERSITY</p><strong>University<br />attendance</strong><span>Cloud Computing · UCS531</span></div>
      </aside>
      <div className="auth-content"><h1>{title}</h1><p>{description}</p>{children}</div>
    </main>
  </div>
}

export function Login() {
  const { login, user } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()
  const role = params.get('role')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [options, setOptions] = useState([])
  const [roleHint, setRoleHint] = useState('')
  const action = useAction()

  useEffect(() => {
    let active = true
    authService.demoOptions().then(items => {
      if (!active) return
      setOptions(items)
      const selected = items.find(option => option.role === role)
      if (selected) { setEmail(selected.email); setPassword(selected.password); setRoleHint(role) }
    }).catch(() => {})
    return () => { active = false }
  }, [role])

  async function submit(event) {
    event.preventDefault()
    const completed = await action.run(() => login({ email, password }), '', { changesData: false })
    if (completed) {
      const role = completed.result.role
      const returnTo = location.state?.role === role ? location.state.returnTo : null
      navigate(returnTo || `/${role}`, { replace: true })
    }
  }

  return <AuthFrame title="Sign in to Rollcall" description="Use your account to open your attendance workspace.">
    <form className="form-stack auth-form" onSubmit={submit}>
      <Alert>{action.error}</Alert>
      <TextField label="Email address" value={email} type="email" autoComplete="username" placeholder="you@example.edu"
        required onChange={event => { setEmail(event.target.value); setRoleHint('') }} />
      <div className="password-field">
        <TextField label="Password" type={show ? 'text' : 'password'} value={password} autoComplete="current-password"
          required onChange={event => { setPassword(event.target.value); setRoleHint('') }} />
        <button type="button" className="icon-button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)}>
          {show ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
      <Link className="auth-reset" to="/forgot-password">Forgot password?</Link>
      <Button type="submit" icon={ArrowRight} disabled={action.busy}>Sign in</Button>
    </form>
    {options.length > 0 && <div className="demo-options">
      <h2>Try a demo account</h2>
      <div>{options.map(option => {
        const Icon = icons[option.role]
        return <button key={option.role} type="button" className={roleHint === option.role ? 'selected' : ''}
          aria-pressed={roleHint === option.role} onClick={() => {
            setEmail(option.email); setPassword(option.password); setRoleHint(option.role); action.clear()
          }}>
          <Icon size={17} />{option.role === 'admin' ? 'Admin' : roleName[option.role]}
        </button>
      })}</div>
    </div>}
    {user && <p className="auth-current">Signed in as {user.name}. <Link to={`/${user.role}`}>Return to dashboard</Link></p>}
  </AuthFrame>
}

export function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [reset, setReset] = useState(null)
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [finished, setFinished] = useState(false)
  const action = useAction()

  async function submit(event) {
    event.preventDefault()
    if (!reset) {
      const completed = await action.run(() => authService.requestPasswordReset(email), '', { changesData: false })
      if (completed) { setReset(completed.result); setCode(completed.result.demoCode ?? '') }
      return
    }
    const completed = await action.run(() => authService.resetPassword({ email, code, password }), '', { changesData: false })
    if (completed) setFinished(true)
  }

  return <AuthFrame title={finished ? 'Password updated' : 'Reset your password'}
    description={finished ? 'Sign in with your new password to continue.' : 'Enter your account email to request a password reset.'}>
    {!finished && <form className="form-stack auth-form" onSubmit={submit}>
      <Alert>{action.error}</Alert>
      {reset?.demoCode && <Alert tone="info">This demo displays your reset code here. No email is sent.</Alert>}
      <TextField label="Email address" type="email" value={email} autoComplete="email" required
        readOnly={Boolean(reset)} onChange={event => setEmail(event.target.value)} />
      {reset && <>
        <TextField label="Reset code" value={code} required onChange={event => setCode(event.target.value)} />
        <TextField label="New password" type="password" value={password} autoComplete="new-password" required minLength={8}
          onChange={event => setPassword(event.target.value)} help="Use at least eight characters." />
      </>}
      <Button type="submit" icon={ArrowRight} disabled={action.busy}>{reset ? 'Update password' : 'Request reset code'}</Button>
    </form>}
    <Link className="text-link auth-back" to="/login"><ArrowLeft size={15} /> Back to sign in</Link>
  </AuthFrame>
}
