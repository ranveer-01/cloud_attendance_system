import { Mail, UserRound } from 'rollcall-icons'
import { useApp } from '../context/AppContext.jsx'
import { Avatar, Alert, Button, PageIntro, Panel, TextField } from '../components/ui.jsx'
import { useAction } from '../hooks/useAction.js'
import { userService } from '../services/userService.js'
import { roleName } from '../utils/format.js'

export default function Profile() {
  const { user } = useApp()
  const action = useAction()

  async function save(event) {
    event.preventDefault()
    const form = event.currentTarget
    const input = Object.fromEntries(new FormData(form))
    const completed = await action.run(() => userService.updateProfile(user, input), 'Profile updated.')
    if (completed) form.elements.password.value = ''
  }

  return <>
    <PageIntro title="My profile" description="Manage your account information and sign-in credentials." />
    <div className="profile-grid">
      <Panel className="profile-identity">
        <Avatar name={user.name} tone={user.role} large /><h2>{user.name}</h2><p>{roleName[user.role]}</p>
        <dl className="definition-list">
          <div><dt>{user.role === 'student' ? 'Roll number' : 'Staff ID'}</dt><dd>{user.reference}</dd></div>
          <div><dt>{user.role === 'student' ? 'Programme' : 'Department'}</dt><dd>{user.department}</dd></div>
          <div><dt>Email address</dt><dd><Mail size={15} /> {user.email}</dd></div>
        </dl>
      </Panel>
      <Panel title="Account settings" description="Update the details displayed in your workspace.">
        <form className="form-stack profile-form" onSubmit={save} key={user.id}>
          <Alert>{action.error}</Alert>
          <TextField label="Full name" name="name" defaultValue={user.name} autoComplete="name" required />
          <TextField label="Email address" name="email" defaultValue={user.email} autoComplete="email" type="email" required />
          <TextField label={user.role === 'student' ? 'Programme' : 'Department'} name="department" defaultValue={user.department} required />
          <TextField label="New password (optional)" name="password" type="password" autoComplete="new-password" minLength={8}
            help="Use at least eight characters to replace your current password." />
          <div><Button type="submit" icon={UserRound} disabled={action.busy}>Save changes</Button></div>
        </form>
      </Panel>
    </div>
  </>
}
