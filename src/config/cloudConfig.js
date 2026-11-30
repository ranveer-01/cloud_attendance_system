export const cloudConfig = Object.freeze({
  region: import.meta.env?.VITE_AWS_REGION,
  userPoolId: import.meta.env?.VITE_COGNITO_USER_POOL_ID,
  clientId: import.meta.env?.VITE_COGNITO_CLIENT_ID,
  apiBaseUrl: import.meta.env?.VITE_ATTENDANCE_API_URL,
})
