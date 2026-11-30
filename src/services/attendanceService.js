import { localAttendanceAdapter } from '../adapters/local/localAttendanceAdapter.js'
import { awsAttendanceAdapter } from '../adapters/aws/awsAttendanceAdapter.js'
import { chooseAdapter } from './provider.js'

export const attendanceService = chooseAdapter(localAttendanceAdapter, awsAttendanceAdapter)
