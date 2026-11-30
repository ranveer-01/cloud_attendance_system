import { localCourseAdapter } from '../adapters/local/localCourseAdapter.js'
import { awsCourseAdapter } from '../adapters/aws/awsCourseAdapter.js'
import { supabaseCourseAdapter } from '../adapters/supabase/supabaseCourseAdapter.js'
import { chooseAdapter } from './provider.js'

export const courseService = chooseAdapter(localCourseAdapter, awsCourseAdapter, supabaseCourseAdapter)