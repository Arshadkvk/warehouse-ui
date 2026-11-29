import { Box, Card, Stack, Typography } from '@mui/material'
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

import type { DashboardSummary } from '../types/dashboard'

interface UtilizationChartProps {
  summary: DashboardSummary
}

export default function UtilizationChart({ summary }: UtilizationChartProps) {
  const data = [
    { name: 'Occupied', value: summary.occupied, color: '#DC2626' },
    { name: 'Free', value: summary.free, color: '#16A34A' },
  ]

  return (
    <Card variant="outlined" sx={{ p: 3, minWidth: 0 }}>
      <Typography variant="h6" sx={{ fontWeight: 600 }}>
        Storage utilization
      </Typography>
      <Box sx={{ height: 280, position: 'relative' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={90}
              isAnimationActive={false}
            >
              {data.map((item) => <Cell key={item.name} fill={item.color} />)}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </Box>
      <Stack spacing={0.5} sx={{ alignItems: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          {summary.utilization_percentage.toFixed(1)}%
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {summary.occupied} of {summary.capacity} locations occupied
        </Typography>
      </Stack>
    </Card>
  )
}
