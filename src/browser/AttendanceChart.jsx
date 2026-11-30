import { useId } from 'react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { percent } from '../utils/format.js'

export default function AttendanceChart({ points }) {
  const fill = useId()
  return (
    <div className="chart-height" role="group" aria-label="Weekly attendance trend">
      <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={160}>
        <AreaChart data={points} margin={{ top: 10, right: 13, bottom: 3, left: 0 }}>
          <defs>
            <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ddeae9" /><stop offset="100%" stopColor="#f7faf9" />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#e7ebe9" vertical={false} strokeDasharray="4 4" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} height={32}
            padding={{ left: 18, right: 18 }} interval="preserveStartEnd" minTickGap={12}
            tick={{ fill: '#596b7b', fontSize: 11 }} />
          <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tickLine={false} axisLine={false}
            width={42} tickFormatter={percent} tick={{ fill: '#596b7b', fontSize: 11 }} />
          <Tooltip formatter={value => [percent(value), 'Attendance']} />
          <Area type="monotone" dataKey="rate" stroke="#306a64" strokeWidth={2.5} fill={`url(#${fill})`}
            isAnimationActive={false} dot={{ r: 3, fill: '#306a64', stroke: '#fff' }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
