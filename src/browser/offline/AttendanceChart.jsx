import { useId, useState } from 'react'
import { percent } from '../../utils/format.js'

const ticks = [100, 75, 50, 25, 0]
const plotWidth = 600
const plotHeight = 186
const top = 10
const baseline = 176
const y = rate => baseline - (baseline - top) * rate / 100
const yPercent = rate => y(rate) / plotHeight * 100 + '%'

export default function AttendanceChart({ points }) {
  const fill = useId()
  const [highlight, setHighlight] = useState(-1)
  const coordinates = points.map((point, i) => {
    const fraction = (i + 0.5) / points.length
    return { ...point, i, x: fraction * plotWidth, left: fraction * 100 + '%' }
  })
  const activePoint = coordinates[highlight]
  const series = coordinates.reduce((segments, point) => {
    if (point.rate === null) {
      if (segments.at(-1).length) segments.push([])
    } else segments.at(-1).push(point)
    return segments
  }, [[]]).filter(segment => segment.length)

  return (
    <div className="chart-height offline-chart" role="group" aria-label="Weekly attendance trend">
      <div className="chart-axes">
        {ticks.map(tick => <span key={tick} style={{ top: yPercent(tick) }}>{tick}%</span>)}
      </div>
      <div className="chart-body">
        <svg viewBox={`0 0 ${plotWidth} ${plotHeight}`} preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id={fill} x2="0" y2="1">
            <stop offset="0%" stopColor="#dcebe8" /><stop offset="100%" stopColor="#f8fbfa" />
          </linearGradient></defs>
          {ticks.map(tick => <line key={tick} x2={plotWidth} y1={y(tick)} y2={y(tick)} stroke="#e2e9e7" strokeDasharray="4 4" />)}
          {series.map(segment => {
            const line = segment.map(point => `${point.x},${y(point.rate)}`).join(' ')
            return <g key={segment[0].i}>
              <polygon points={`${segment[0].x},${baseline} ${line} ${segment.at(-1).x},${baseline}`} fill={`url(#${fill})`} />
              <polyline points={line} vectorEffect="non-scaling-stroke" fill="none" stroke="#306a64" strokeWidth="2.5" />
            </g>
          })}
        </svg>
        {coordinates.filter(point => point.rate !== null).map(point => (
          <button key={point.i} type="button" className="chart-point" aria-label={`${point.label}, ${percent(point.rate)} attendance`}
            style={{ left: point.left, top: yPercent(point.rate) }}
            onFocus={() => setHighlight(point.i)} onBlur={() => setHighlight(-1)}
            onMouseEnter={() => setHighlight(point.i)} onMouseLeave={() => setHighlight(-1)} />
        ))}
        {activePoint && activePoint.rate !== null && (
          <span className="chart-tip" data-below={activePoint.rate >= 75} aria-hidden="true"
            style={{ '--point-x': activePoint.left, top: yPercent(activePoint.rate) }}>
            {activePoint.label} · {percent(activePoint.rate)}
          </span>
        )}
      </div>
      <div className="chart-dates" style={{ '--week-count': points.length }}>
        {points.map(point => <span key={point.label}>{point.label}</span>)}
      </div>
    </div>
  )
}
