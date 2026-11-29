import { Box, Card, Typography } from '@mui/material'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined'
import GridViewIcon from '@mui/icons-material/GridView'
import DonutLargeIcon from '@mui/icons-material/DonutLarge'

interface WarehouseStatsProps {
  capacity: number
  occupied: number
  free: number
}

export default function WarehouseStats({ capacity, occupied, free }: WarehouseStatsProps) {
  const utilization = capacity > 0 ? ((occupied / capacity) * 100).toFixed(1) : '0.0'
  const stats = [
    { label: 'Total capacity', value: capacity, icon: GridViewIcon, color: '#2563EB' },
    { label: 'Occupied', value: occupied, icon: Inventory2OutlinedIcon, color: '#B91C1C' },
    { label: 'Available', value: free, icon: CheckCircleOutlinedIcon, color: '#15803D' },
    { label: 'Utilization', value: `${utilization}%`, icon: DonutLargeIcon, color: '#475569' },
  ]

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'repeat(2, minmax(0, 1fr))',
          lg: 'repeat(4, minmax(0, 1fr))',
        },
        gap: { xs: 1, sm: 1.5 },
      }}
    >
      {stats.map(({ label, value, icon: Icon, color }) => (
        <Card
          key={label}
          variant="outlined"
          sx={{ p: { xs: 1.25, sm: 1.5 }, display: 'flex', alignItems: 'center', gap: 1 }}
        >
          <Icon fontSize="small" sx={{ color }} />
          <Box>
            <Typography variant="body2" color="text.secondary">
              {label}
            </Typography>
            <Typography sx={{ color, fontWeight: 700, fontSize: 22, lineHeight: 1.2 }}>
              {value}
            </Typography>
          </Box>
        </Card>
      ))}
    </Box>
  )
}
