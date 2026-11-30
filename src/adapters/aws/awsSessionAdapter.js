import { awsAdapter } from './notConfigured.js'

export const awsSessionAdapter = awsAdapter('session', ['list','start','renew','end'])
