import { useMemo } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'
import { formatPrice } from '../../data/mockData'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="card px-3 py-2 shadow-card text-sm">
      <p className="text-gray-500 text-xs mb-1">{label}</p>
      <p className="font-bold text-gray-900 dark:text-white">{formatPrice(payload[0].value)}</p>
    </div>
  )
}

export default function PriceChart({ data, lowestPrice }) {
  const prices = useMemo(() => data.map(d => d.price), [data])
  const minP = Math.min(...prices) * 0.97
  const maxP = Math.max(...prices) * 1.03

  // Show every 3rd label to avoid crowding
  const tickData = data.map((d, i) => ({ ...d, showTick: i % 3 === 0 }))

  return (
    <div className="w-full h-56">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="priceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3DBCB0" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3DBCB0" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: '#9CA3AF' }}
            axisLine={false}
            tickLine={false}
            interval={2}
          />
          <YAxis
            domain={[minP, maxP]}
            tick={{ fontSize: 11, fill: '#9CA3AF' }}
            axisLine={false}
            tickLine={false}
            width={75}
            tickFormatter={v => formatPrice(v).replace('R$\u00a0', 'R$ ')}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="price"
            stroke="#3DBCB0"
            strokeWidth={2.5}
            fill="url(#priceGrad)"
            dot={false}
            activeDot={{ r: 5, fill: '#3DBCB0', stroke: '#fff', strokeWidth: 2 }}
          />
          {/* Lowest price reference line approximated via data */}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
