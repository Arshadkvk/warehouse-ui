import RefreshIcon from '@mui/icons-material/Refresh'
import { Alert, Box, Button, CircularProgress, LinearProgress, Stack, Typography } from '@mui/material'

import DashboardStats from '../components/DashboardStats'
import InventoryTable from '../components/InventoryTable'
import OccupancyChart from '../components/OccupancyChart'
import RecentOperations from '../components/RecentOperations'
import UtilizationChart from '../components/UtilizationChart'
import { useDashboard } from '../hooks/useDashboard'

export default function DashboardPage() {
  const { data, isPending, isError, isFetching, dataUpdatedAt, refetch } = useDashboard()

  if (isPending) {
    return (
      <Box sx={{ minHeight: 300, display: 'grid', placeItems: 'center' }}>
        <CircularProgress />
      </Box>
    )
  }

  if (!data) {
    return (
      <Alert
        severity="error"
        action={<Button color="inherit" onClick={() => void refetch()}>Retry</Button>}
      >
        Unable to load dashboard information.
      </Alert>
    )
  }

  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' } }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: 24, sm: 32 } }}>
            Warehouse analytics
          </Typography>
          <Typography color="text.secondary">
            Monitor warehouse occupancy and inventory.
          </Typography>
        </Box>
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          disabled={isFetching}
          onClick={() => void refetch()}
        >
          Refresh
        </Button>
      </Stack>

      {isError && (
        <Alert severity="warning">
          Unable to refresh dashboard data. Showing the last successful response.
        </Alert>
      )}
      <DashboardStats summary={data.summary} />
      <Box sx={{ height: 4 }}>{isFetching && <LinearProgress />}</Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            lg: 'minmax(0, 2fr) minmax(0, 1fr)',
          },
          gap: 3,
        }}
      >
        <OccupancyChart history={data.history} capacity={data.summary.capacity} />
        <UtilizationChart summary={data.summary} />
      </Box>
      <InventoryTable inventory={data.inventory} totalQuantity={data.summary.total_quantity} />
      <RecentOperations operations={data.recent_operations} />
      <Typography variant="caption" color="text.secondary">
        Automatically refreshes every 3 seconds while active.
        {' '}Last updated: {new Date(dataUpdatedAt).toLocaleTimeString()}
      </Typography>
    </Stack>
  )
}
