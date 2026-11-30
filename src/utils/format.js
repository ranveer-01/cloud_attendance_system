export const percent = value => value === null || value === undefined ? '—' : `${value}%`

export const initials = name => name.trim().replace(/^Dr\.\s+/, '').split(/\s+/)
  .slice(0, 2).map(part => part[0]).join('').toUpperCase()

export const dateLabel = (value, options = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  value ? new Intl.DateTimeFormat('en-IN', options).format(new Date(value)) : '—'

export const timeLabel = value => dateLabel(value, { hour: 'numeric', minute: '2-digit' })

export const number = value => new Intl.NumberFormat('en-IN').format(value)

export const roleName = { faculty: 'Faculty', student: 'Student', admin: 'Administrator' }

export function matches(query, ...values) {
  const term = query.trim().toLowerCase()
  return values.some(value => String(value ?? '').toLowerCase().includes(term))
}
