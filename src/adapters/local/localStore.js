import { createMockData } from '../../data/mockData.js'

export const storageKey = 'rollcall.workspace.v1'
const changeEvent = 'rollcall:workspace-change'

export function readWorkspace() {
  const contents = localStorage.getItem(storageKey)
  if (contents) return JSON.parse(contents)
  const workspace = createMockData()
  localStorage.setItem(storageKey, JSON.stringify(workspace))
  return workspace
}

export async function updateWorkspace(mutate) {
  const commit = () => {
    const workspace = readWorkspace()
    const result = mutate(workspace)
    localStorage.setItem(storageKey, JSON.stringify(workspace))
    globalThis.dispatchEvent(new Event(changeEvent))
    return result
  }
  if (globalThis.navigator?.locks) return navigator.locks.request(storageKey, commit)
  return commit()
}

export function subscribeWorkspace(listener) {
  const onStorage = event => {
    if (event.key === storageKey || event.key === null) listener()
  }
  globalThis.addEventListener('storage', onStorage)
  globalThis.addEventListener(changeEvent, listener)
  return () => {
    globalThis.removeEventListener('storage', onStorage)
    globalThis.removeEventListener(changeEvent, listener)
  }
}
