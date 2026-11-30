import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { authService } from '../services/authService.js'
import { subscribeChanges } from '../services/provider.js'
import { Check, CircleAlert, X } from 'rollcall-icons'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')
  const [revision, setRevision] = useState(0)
  const [notice, setNotice] = useState(null)

  const refresh = useCallback(() => setRevision(value => value + 1), [])
  const notify = useCallback((message, kind = 'success') => setNotice({ message, kind }), [])

  useEffect(() => subscribeChanges(refresh), [refresh])

  useEffect(() => {
    let active = true
    authService.currentUser().then(account => {
      if (active) { setUser(account); setError(''); setReady(true) }
    }).catch(err => {
      if (active) { setError(err.message); setReady(true) }
    })
    return () => { active = false }
  }, [revision])

  useEffect(() => {
    if (!notice) return
    const timeout = setTimeout(() => setNotice(null), 4000)
    return () => clearTimeout(timeout)
  }, [notice])

  async function login(values) {
    const account = await authService.login(values)
    setUser(account)
    refresh()
    return account
  }

  async function logout() {
    try {
      await authService.logout()
      setUser(null)
      refresh()
    } catch (err) {
      notify(err.message, 'error')
    }
  }

  const NoticeIcon = notice?.kind === 'error' ? CircleAlert : Check
  return (
    <AppContext.Provider value={{ user, ready, error, revision, refresh, login, logout, notify }}>
      {children}
      <div className="notice-area" aria-live="polite">
        {notice && <div className={`toast ${notice.kind}`}>
          <NoticeIcon size={18} />
          <span>{notice.message}</span>
          <button className="icon-button" aria-label="Dismiss notification" onClick={() => setNotice(null)}><X size={16} /></button>
        </div>}
      </div>
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
