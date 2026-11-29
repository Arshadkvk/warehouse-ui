import { Box, Card, Typography } from '@mui/material'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import type { OccupancyHistory } from '../types/dashboard'

interface OccupancyChartProps {
  history: OccupancyHistory[]
  capacity: number
}

export default function OccupancyChart({ history, capacity }: OccupancyChartProps) {
  const chartData = history.map((item) => ({
    ...item,
    label: new Date(`${item.date}T00:00:00`).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
    }),
  }))

  return (
    <Card variant="outlined" sx={{ p: { xs: 2, sm: 3 }, minWidth: 0 }}>
      <Typography variant="h6" sx={{ fontWeight: 600 }}>
        Seven-day occupancy history
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Occupied and available storage locations.
      </Typography>

      <Box sx={{ width: '100%', height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis dataKey="label" tick={{ fontSize: 12 }} />
            <YAxis domain={[0, capacity]} allowDecimals={false} width={35} />
            <Tooltip />
            <Legend />
            <Line
              type="linear"
              dataKey="occupied"
              name="Occupied"
              stroke="#DC2626"
              strokeWidth={2.5}
              dot={{ r: 4 }}
              connectNulls={false}
              isAnimationActive={false}
            />
            <Line
              type="linear"
              dataKey="free"
              name="Free capacity"
              stroke="#16A34A"
              strokeWidth={2.5}
              dot={{ r: 4 }}
              connectNulls={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>

      <Typography variant="caption" color="text.secondary">
        Historical daily occupancy includes synthetic demo records.
        Today's value reflects current warehouse occupancy.
      </Typography>
    </Card>
  )
}
