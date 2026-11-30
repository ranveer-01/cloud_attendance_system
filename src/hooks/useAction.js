import { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'

export function useAction() {
  const { notify, refresh } = useApp()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function run(action, success, { changesData = true } = {}) {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const result = await action()
      if (changesData) refresh()
      if (success) notify(success)
      return { result }
    } catch (err) {
      setError(err.message)
      return null
    } finally {
      setBusy(false)
    }
  }

  return { run, busy, error, clear: () => setError('') }
}
