import { useEffect, useId, useRef } from 'react'
import { Link } from 'react-router-dom'
import { CircleAlert, ClipboardList, ScanLine, Search, X } from 'rollcall-icons'
import { initials } from '../utils/format.js'

export function Brand({ subtitle, to = '/' }) {
  return <Link className="brand" to={to} aria-label="Rollcall home">
    <span className="brand-symbol"><ScanLine size={23} strokeWidth={2.2} /></span>
    <span><strong>Rollcall<span className="brand-period">.</span></strong>{subtitle && <small>{subtitle}</small>}</span>
  </Link>
}

export function Button({ to, children, icon: Icon, variant = 'primary', className = '', type = 'button', ...props }) {
  const classes = `button button-${variant} ${className}`
  const content = <>{Icon && <Icon size={17} />}<span>{children}</span></>
  return to ? <Link to={to} className={classes} {...props}>{content}</Link>
    : <button type={type} className={classes} {...props}>{content}</button>
}

export function PageIntro({ title, description, children, meta }) {
  return <header className="page-intro">
    <div>{meta && <p className="eyebrow">{meta}</p>}<h1>{title}</h1>{description && <p>{description}</p>}</div>
    {children && <div className="page-actions">{children}</div>}
  </header>
}

export function Panel({ title, description, action, className = '', children }) {
  return <section className={`panel ${className}`}>
    {(title || action) && <header className="panel-header">
      <div>{title && <h2>{title}</h2>}{description && <p>{description}</p>}</div>{action}
    </header>}
    {children}
  </section>
}

export function Avatar({ name, tone = '', large = false }) {
  return <span className={`avatar ${tone} ${large ? 'avatar-large' : ''}`} aria-hidden="true">{initials(name)}</span>
}

export function Badge({ children, tone = '' }) {
  return <span className={`badge ${tone}`}><i aria-hidden="true" />{children}</span>
}

export function StatusBadge({ status }) {
  const colors = { Present: 'green', Absent: 'red', Completed: 'gray', Pending: 'amber', Open: 'green', Active: 'green', Inactive: 'gray', Archived: 'gray' }
  return <Badge tone={colors[status]}>{status}</Badge>
}

export function Empty({ title = 'Nothing here yet', description, icon: Icon = ClipboardList, children }) {
  return <div className="empty">
    <span className="empty-icon"><Icon size={21} /></span><h3>{title}</h3>
    {description && <p>{description}</p>}{children}
  </div>
}

export function Alert({ children, tone = 'error' }) {
  if (!children) return null
  return <div className={`alert alert-${tone}`} role={tone === 'error' ? 'alert' : 'status'}><CircleAlert size={18} /><div>{children}</div></div>
}

export function Loading() {
  return <div className="loading" role="status" aria-label="Loading workspace">
    <div className="skeleton skeleton-title" /><div className="skeleton skeleton-line" />
    <div className="skeleton-grid">{[1, 2, 3, 4].map(value => <div className="skeleton" key={value} />)}</div>
    <div className="skeleton skeleton-panel" />
  </div>
}

export function Resource({ source, children }) {
  if (source.error) return <Alert>{source.error}</Alert>
  if (!source.data) return <Loading />
  return children(source.data)
}

export function TextField({ label, help, className = '', ...props }) {
  return <label className={`field ${className}`}><span>{label}</span><input {...props} />{help && <small>{help}</small>}</label>
}

export function SelectField({ label, children, className = '', ...props }) {
  return <label className={`field ${className}`}><span>{label}</span><select {...props}>{children}</select></label>
}

export function SearchField({ value, onChange, placeholder = 'Search', label = placeholder }) {
  return <label className="search-field"><Search size={17} /><span className="sr-only">{label}</span>
    <input type="search" placeholder={placeholder} value={value} onChange={event => onChange(event.target.value)} />
  </label>
}

export function DataTable({ columns, rows, empty = 'No matching results', description, caption }) {
  if (!rows.length) return <Empty title={empty} description={description} />
  return <div className="table-scroll" tabIndex={0} role="region" aria-label={caption}>
    <table>
      <caption className="sr-only">{caption}</caption>
      <thead><tr>{columns.map(column => <th key={column.key} scope="col" className={column.className}>{column.label}</th>)}</tr></thead>
      <tbody>{rows.map(row => <tr key={row.id}>{columns.map(column =>
        <td key={column.key} className={column.className}>{column.render ? column.render(row) : row[column.key]}</td>
      )}</tr>)}</tbody>
    </table>
  </div>
}

export function Dialog({ title, description, onClose, children, busy = false }) {
  const dialog = useRef(null)
  const id = useId()
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])
  return <dialog ref={dialog} className="dialog" aria-labelledby={id} onCancel={event => {
    event.preventDefault()
    if (!busy) onClose()
  }} onClick={event => {
    if (!busy && event.target === event.currentTarget) onClose()
  }}>
    <div className="dialog-inner">
      <header><div><h2 id={id}>{title}</h2>{description && <p>{description}</p>}</div>
        <button type="button" className="icon-button" aria-label="Close dialog" onClick={onClose} disabled={busy}><X size={19} /></button>
      </header>
      {children}
    </div>
  </dialog>
}
