import {
  Box,
  Card,
  Typography,
  Stack,
  Chip,
  Button,
  Alert,
  CircularProgress,
  LinearProgress,
  Divider,
} from '@mui/material'

import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing'
import BatteryFullIcon from '@mui/icons-material/BatteryFull'
import RefreshIcon from '@mui/icons-material/Refresh'
import AccessTimeIcon from '@mui/icons-material/AccessTime'

import { useShuttle } from '../hooks/useShuttle'

const statusConfig = {
  IDLE: {
    label: 'Idle',
    color: 'success',
    description: 'Shuttle is available.',
  },
  BUSY: {
    label: 'Busy',
    color: 'warning',
    description: 'Shuttle is performing an operation.',
  },
  OFFLINE: {
    label: 'Offline',
    color: 'error',
    description: 'Shuttle is currently unavailable.',
  },
} as const

export default function ShuttlePage() {

  const {
    data,
    isPending,
    isError,
    isFetching,
    dataUpdatedAt,
    refetch,
  } = useShuttle()

  if (isPending) {
    return (
      <Box
        sx={{
          minHeight: 300,
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <CircularProgress />
      </Box>
    )
  }

  if (!data) {
    return (
      <Alert
        severity="error"
        action={
          <Button
            color="inherit"
            onClick={() => void refetch()}
          >
            Retry
          </Button>
        }
      >
        Unable to load shuttle information.
      </Alert>
    )
  }

  const status = statusConfig[data.status] ?? {
    label: 'Unknown',
    color: 'default',
    description: 'Unrecognized shuttle status.',
  } as const

  const battery = data.battery_percentage

  const batteryColor =
    battery <= 20
      ? 'error'
      : battery <= 50
        ? 'warning'
        : 'success'

  const batteryMessage =
    battery <= 20
      ? 'Low battery'
      : battery <= 50
        ? 'Moderate battery level'
        : 'Normal battery level'

  return (
    <Stack spacing={3}>

      {/* Page header */}

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        sx={{ justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' } }}
        spacing={2}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700,
              fontSize: { xs: 24, sm: 32 },
            }}
          >
            Shuttle monitoring
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ mt: 0.5 }}
          >
            Monitor shuttle status and battery level.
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

      {/* Refresh error */}

      {isError && (
        <Alert severity="warning">
          Unable to refresh shuttle information.
          Showing the last successful response.
        </Alert>
      )}

      <Box sx={{ height: 4 }}>
        {isFetching && <LinearProgress />}
      </Box>

      {/* Shuttle information */}

      <Card
        variant="outlined"
        sx={{
          p: { xs: 2, sm: 4 },
          maxWidth: 800,
        }}
      >
        <Stack spacing={3}>

          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: 'center' }}
          >

            <Box
              sx={{
                bgcolor: '#EFF6FF',
                color: '#2563EB',
                borderRadius: 3,
                p: { xs: 2, sm: 3 },
                display: 'flex',
              }}
            >
              <PrecisionManufacturingIcon
                sx={{
                  fontSize: {
                    xs: 42,
                    sm: 64,
                  },
                }}
              />
            </Box>

            <Box>
              <Typography
                variant="body2"
                color="text.secondary"
              >
                Shuttle identifier
              </Typography>

              <Typography
                variant="h4"
                sx={{ fontWeight: 700 }}
              >
                {data.identifier}
              </Typography>

              <Chip
                label={status.label}
                color={status.color}
                size="small"
                sx={{ mt: 1 }}
              />
            </Box>

          </Stack>

          <Divider />

          {/* Battery section */}

          <Stack spacing={2}>

            <Stack
              direction="row"
              sx={{ alignItems: 'center', justifyContent: 'space-between' }}
            >

              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: 'center' }}
              >
                <BatteryFullIcon
                  color={batteryColor}
                />

                <Typography sx={{ fontWeight: 600 }}>
                  Battery level
                </Typography>
              </Stack>

              <Typography
                variant="h4"
                sx={{ fontWeight: 700 }}
                color={`${batteryColor}.main`}
              >
                {battery}%
              </Typography>

            </Stack>

            <LinearProgress
              variant="determinate"
              value={battery}
              color={batteryColor}
              aria-label="Shuttle battery percentage"
              sx={{
                height: 14,
                borderRadius: 10,

                '& .MuiLinearProgress-bar': {
                  borderRadius: 10,
                },
              }}
            />

            <Typography
              variant="body2"
              color={`${batteryColor}.main`}
            >
              {batteryMessage}
            </Typography>

          </Stack>

          <Divider />

          {/* Operational status */}

          <Box>
            <Typography
              variant="body2"
              color="text.secondary"
            >
              Operational status
            </Typography>

            <Typography
              variant="h6"
              sx={{ fontWeight: 600, mt: 0.5 }}
            >
              {status.label}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              {status.description}
            </Typography>
          </Box>

        </Stack>
      </Card>

      {/* Monitoring information */}

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, minmax(0, 1fr))',
          },
          gap: 2,
          maxWidth: 800,
        }}
      >

        <Card variant="outlined" sx={{ p: 3 }}>

          <RefreshIcon color="primary" />

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 1 }}
          >
            Refresh interval
          </Typography>

          <Typography variant="h6">
            Every 3 seconds
          </Typography>

        </Card>

        <Card variant="outlined" sx={{ p: 3 }}>

          <AccessTimeIcon color="primary" />

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 1 }}
          >
            Last updated
          </Typography>

          <Typography variant="h6">
            {new Date(
              dataUpdatedAt
            ).toLocaleTimeString()}
          </Typography>

        </Card>

      </Box>

      <Typography
        variant="caption"
        color="text.secondary"
      >
        Read-only monitoring. Shuttle information
        is retrieved from the warehouse database.
      </Typography>

    </Stack>
  )
}
