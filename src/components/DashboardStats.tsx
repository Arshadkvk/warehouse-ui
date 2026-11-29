import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined'
import GridViewIcon from '@mui/icons-material/GridView'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import PieChartOutlinedIcon from '@mui/icons-material/PieChartOutlined'
import { Box, Card, Stack, Typography } from '@mui/material'

import type { DashboardSummary } from '../types/dashboard'

interface DashboardStatsProps {
  summary: DashboardSummary
}

export default function DashboardStats({ summary }: DashboardStatsProps) {
  const cards = [
    { label: 'Total capacity', value: summary.capacity, color: '#2563EB', icon: GridViewIcon },
    { label: 'Occupied locations', value: summary.occupied, color: '#DC2626', icon: Inventory2OutlinedIcon },
    { label: 'Free locations', value: summary.free, color: '#16A34A', icon: CheckCircleOutlinedIcon },
    {
      label: 'Utilization',
      value: `${summary.utilization_percentage.toFixed(1)}%`,
      color: '#7C3AED',
      icon: PieChartOutlinedIcon,
    },
  ]

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'repeat(2, minmax(0, 1fr))',
          lg: 'repeat(4, minmax(0, 1fr))',
        },
        gap: 2,
      }}
    >
      {cards.map(({ label, value, color, icon: Icon }) => (
        <Card key={label} variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
          <Stack spacing={1.5}>
            <Icon sx={{ color }} />
            <Typography variant="body2" color="text.secondary">{label}</Typography>
            <Typography
              variant="h4"
              sx={{ fontWeight: 700, color, fontSize: { xs: 24, sm: 32 } }}
            >
              {value}
            </Typography>
          </Stack>
        </Card>
      ))}
    </Box>
  )
}
