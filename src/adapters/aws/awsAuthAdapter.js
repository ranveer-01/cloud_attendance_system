import { awsAdapter } from './notConfigured.js'

export const awsAuthAdapter = awsAdapter('auth', ['demoOptions','currentUser','login','logout','requestPasswordReset','resetPassword'])
