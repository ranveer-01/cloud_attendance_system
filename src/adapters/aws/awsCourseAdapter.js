import { awsAdapter } from './notConfigured.js'

export const awsCourseAdapter = awsAdapter('course', ['list','save','setActive','listEnrollments','enroll','removeEnrollment'])
