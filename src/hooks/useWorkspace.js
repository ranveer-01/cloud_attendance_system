import { useEffect, useMemo, useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { loadWorkspace } from '../services/workspaceService.js'
import { attendanceView } from '../utils/attendance.js'

export function useWorkspace() {
  const { user, revision } = useApp()
  const [state, setState] = useState({ owner: null, source: null, error: '' })
  const owner = user?.id

  useEffect(() => {
    if (!owner) return
    let active = true
    loadWorkspace({ id: owner }).then(source => {
      if (active) setState({ owner, source, error: '' })
    }).catch(error => {
      if (active) setState({ owner, source: null, error: error.message })
    })
    return () => { active = false }
  }, [owner, revision])

  const data = useMemo(() => state.source ? attendanceView(state.source) : null, [state.source])
  return state.owner === owner ? { data, error: state.error } : { data: null, error: '' }
}
