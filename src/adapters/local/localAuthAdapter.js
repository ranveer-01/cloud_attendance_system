import { demoLoginOptions } from '../../data/mockData.js'
import { validEmail, validPassword } from './access.js'
import { readWorkspace, updateWorkspace } from './localStore.js'

const authKey = 'rollcall.account.v1'

export const localAuthAdapter = {
  async demoOptions() {
    return demoLoginOptions
  },
  async currentUser() {
    const id = sessionStorage.getItem(authKey)
    if (!id) return null
    const user = readWorkspace().users.find(row => row.id === id && row.active)
    if (!user) sessionStorage.removeItem(authKey)
    return user ?? null
  },
  async login({ email, password }) {
    const workspace = readWorkspace()
    const user = workspace.users.find(row => row.active && row.email === email.trim().toLowerCase())
    if (!user || !workspace.passwords[user.id] || workspace.passwords[user.id] !== password) {
      throw new Error('Check your email address and password and try again.')
    }
    sessionStorage.setItem(authKey, user.id)
    return user
  },
  async logout() {
    sessionStorage.removeItem(authKey)
  },
  async requestPasswordReset(email) {
    const normalized = validEmail(email)
    return updateWorkspace(workspace => {
      const user = workspace.users.find(row => row.email === normalized && row.active)
      if (!user) throw new Error('This email does not match an active demo account.')
      const token = crypto.randomUUID()
      workspace.resets[user.id] = { token, expiresAt: Date.now() + 15 * 60_000 }
      return { demoCode: token }
    })
  },
  async resetPassword({ email, code, password }) {
    const normalized = validEmail(email)
    const nextPassword = validPassword(password)
    await updateWorkspace(workspace => {
      const user = workspace.users.find(row => row.email === normalized && row.active)
      const reset = user && workspace.resets[user.id]
      if (!reset || reset.token !== code.trim() || reset.expiresAt <= Date.now()) {
        throw new Error('That reset code is invalid or expired. Request a new code.')
      }
      workspace.passwords[user.id] = nextPassword
      delete workspace.resets[user.id]
    })
  },
}
