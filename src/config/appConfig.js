export const appConfig = Object.freeze({
  name: 'Rollcall',
  institution: 'Thapar University',
  dataProvider: import.meta.env?.VITE_DATA_PROVIDER || 'LOCAL',
  attendanceThreshold: 75,
  qrDurationSeconds: 60,
})
