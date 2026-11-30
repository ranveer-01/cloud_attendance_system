import { awsAdapter } from './notConfigured.js'

export const awsUserAdapter = awsAdapter('user', ['list','save','setActive','updateProfile'])
