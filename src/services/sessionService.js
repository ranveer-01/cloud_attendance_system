import { localSessionAdapter } from '../adapters/local/localSessionAdapter.js'
import { awsSessionAdapter } from '../adapters/aws/awsSessionAdapter.js'
import { supabaseSessionAdapter } from '../adapters/supabase/supabaseSessionAdapter.js'
import { chooseAdapter } from './provider.js'

export const sessionService = chooseAdapter(localSessionAdapter, awsSessionAdapter, supabaseSessionAdapter)
