import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing'
import RefreshIcon from '@mui/icons-material/Refresh'
import {
  Alert, Box, Button, Card, Chip, CircularProgress, LinearProgress,
  Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography,
} from '@mui/material'

import { useShuttles } from '../hooks/useShuttles'

const statusConfig = {
  IDLE: { label: 'Idle', color: 'success' },
  BUSY: { label: 'Busy', color: 'warning' },
  OFFLINE: { label: 'Offline', color: 'error' },
} as const

export default function ShuttlePage() {
  const { data, isPending, isError, isFetching, dataUpdatedAt, refetch } = useShuttles()

  return (
    <Stack spacing={2}>
      <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
        <Typography component="h1" variant="h5">Shuttles</Typography>
        <Button
          size="small"
          variant="outlined"
          startIcon={<RefreshIcon />}
          disabled={isFetching}
          onClick={() => void refetch()}
        >
          Refresh
        </Button>
      </Stack>

      {isPending && <CircularProgress size={24} aria-label="Loading shuttles" />}
      {isError && (
        <Alert severity={data ? 'warning' : 'error'}>
          {data ? 'Refresh failed. Showing the last saved results.' : 'Unable to load shuttles.'}
        </Alert>
      )}
      {data && (
        <>
          <TableContainer component={Card} variant="outlined">
            <Table size="small" aria-label="Shuttles">
              <TableHead sx={{ bgcolor: 'grey.50' }}>
                <TableRow>
                  <TableCell>Shuttle</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Battery</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.map((shuttle) => {
                  const status = statusConfig[shuttle.status]
                  const battery = shuttle.battery_percentage
                  const color = battery <= 20 ? 'error' : battery <= 50 ? 'warning' : 'success'

                  return (
                    <TableRow key={shuttle.identifier} hover>
                      <TableCell component="th" scope="row" sx={{ py: 1.75 }}>
                        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                          <Box
                            sx={{
                              width: 40,
                              height: 40,
                              flexShrink: 0,
                              display: 'grid',
                              placeItems: 'center',
                              borderRadius: 1.5,
                              bgcolor: '#EFF6FF',
                              color: 'primary.main',
                            }}
                          >
                            <PrecisionManufacturingIcon fontSize="small" />
                          </Box>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {shuttle.identifier}
                          </Typography>
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <Chip label={status.label} color={status.color} size="small" variant="outlined" />
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" sx={{ alignItems: 'center', gap: 1 }}>
                          <Box sx={{ width: { sm: 96, md: 128 }, display: { xs: 'none', sm: 'block' } }}>
                            <LinearProgress
                              variant="determinate"
                              value={battery}
                              color={color}
                              aria-label={shuttle.identifier + ' battery'}
                              sx={{ height: 6, borderRadius: 1 }}
                            />
                          </Box>
                          <Typography variant="body2">{battery}%</Typography>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  )
                })}
                {data.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={3}>No shuttles registered.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <Typography variant="caption" color="text.secondary">
            Last updated: {new Date(dataUpdatedAt).toLocaleTimeString()}
          </Typography>
        </>
      )}
    </Stack>
  )
}
