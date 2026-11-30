import { appConfig } from '../config/appConfig.js'
import { subscribeWorkspace } from '../adapters/local/localStore.js'
import { subscribeSupabase } from '../adapters/supabase/supabaseHelpers.js'

export function chooseAdapter(local, aws, supabase) {
  switch (appConfig.dataProvider) {
    case 'LOCAL': return local
    case 'AWS': return aws
    case 'SUPABASE': return supabase
    default: throw new Error('Set VITE_DATA_PROVIDER to LOCAL, AWS, or SUPABASE.')
  }
}

export const subscribeChanges = chooseAdapter(subscribeWorkspace, () => () => {}, subscribeSupabase)