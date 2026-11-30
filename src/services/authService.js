import { localAuthAdapter } from '../adapters/local/localAuthAdapter.js'
import { awsAuthAdapter } from '../adapters/aws/awsAuthAdapter.js'
import { supabaseAuthAdapter } from '../adapters/supabase/supabaseAuthAdapter.js'
import { chooseAdapter } from './provider.js'

export const authService = chooseAdapter(localAuthAdapter, awsAuthAdapter, supabaseAuthAdapter)