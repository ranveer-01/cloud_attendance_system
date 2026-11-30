import { demoLoginOptions } from '../../data/mockData.js'
import { supabase } from '../../config/supabaseClient.js'
import { mapUser, unwrap, validEmail, validPassword } from './supabaseHelpers.js'

const authKey = 'rollcall.account.v1'
const resetStore = new Map()

export const supabaseAuthAdapter = {
  async demoOptions() {
    return demoLoginOptions
  },
  async currentUser() {
    const id = sessionStorage.getItem(authKey)
    if (!id) return null
    const { data, error } = await supabase.from('users').select('*').eq('id', id).eq('active', true).maybeSingle()
    if (error || !data) {
      sessionStorage.removeItem(authKey)
      return null
    }
    return mapUser(data)
  },
  async login({ email, password }) {
    const normalized = String(email ?? '').trim().toLowerCase()
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', normalized)
      .eq('active', true)
      .maybeSingle()

    if (error || !data || data.password !== password) {
      throw new Error('Check your email address and password and try again.')
    }
    sessionStorage.setItem(authKey, data.id)
    return mapUser(data)
  },
  async logout() {
    sessionStorage.removeItem(authKey)
  },
  async requestPasswordReset(email) {
    const normalized = validEmail(email)
    const { data } = await supabase.from('users').select('id').eq('email', normalized).eq('active', true).maybeSingle()
    if (!data) throw new Error('This email does not match an active demo account.')
    const token = crypto.randomUUID()
    resetStore.set(data.id, { token, expiresAt: Date.now() + 15 * 60_000 })
    return { demoCode: token }
  },
  async resetPassword({ email, code, password }) {
    const normalized = validEmail(email)
    const nextPassword = validPassword(password)
    const { data } = await supabase.from('users').select('id').eq('email', normalized).eq('active', true).maybeSingle()
    const reset = data && resetStore.get(data.id)
    if (!reset || reset.token !== code.trim() || reset.expiresAt <= Date.now()) {
      throw new Error('That reset code is invalid or expired. Request a new code.')
    }
    unwrap(await supabase.from('users').update({ password: nextPassword }).eq('id', data.id))
    resetStore.delete(data.id)
  },
}
