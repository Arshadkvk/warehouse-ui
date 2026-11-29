import { useState } from 'react'
import AddBoxOutlinedIcon from '@mui/icons-material/AddBoxOutlined'
import RefreshIcon from '@mui/icons-material/Refresh'
import RemoveCircleOutlinedIcon from '@mui/icons-material/RemoveCircleOutlined'
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  LinearProgress,
  Snackbar,
  Stack,
  Typography,
} from '@mui/material'

import { useAuth } from '../auth/useAuth'
import LoadPalletDialog from '../components/LoadPalletDialog'
import PalletDetails from '../components/PalletDetails'
import UnloadPalletDialog from '../components/UnloadPalletDialog'
import WarehouseGrid from '../components/WarehouseGrid'
import WarehouseStats from '../components/WarehouseStats'
import { useWarehouse } from '../hooks/useWarehouse'
import type { StorageLocation } from '../types/warehouse'

export default function WarehousePage() {
  const { user } = useAuth()
  const [selectedCode, setSelectedCode] = useState<string | null>(null)
  const [loadOpen, setLoadOpen] = useState(false)
  const [unloadTarget, setUnloadTarget] = useState<StorageLocation | null>(null)
  const [successMessage, setSuccessMessage] = useState('')
  const { data, isPending, isError, isFetching, dataUpdatedAt, refetch } = useWarehouse()
  const canManageStock = user?.role === 'ADMIN' || user?.role === 'TECHNICIAN'

  const handleSuccess = (message: string) => {
    setLoadOpen(false)
    setUnloadTarget(null)
    setSuccessMessage(message)
  }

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
        action={
          <Button color="inherit" onClick={() => void refetch()}>
            Retry
          </Button>
        }
      >
        Unable to load warehouse data. Please try again.
      </Alert>
    )
  }

  const selectedLocation =
    data.locations.find((location) => location.code === selectedCode) ?? null
  const currentUnloadLocation =
    data.locations.find((location) => location.code === unloadTarget?.code) ?? null
  const initialLoadLocation =
    selectedLocation && !selectedLocation.is_transfer_point && !selectedLocation.is_occupied
      ? selectedLocation.code
      : ''

  return (
    <Stack spacing={2}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: 22, sm: 26 } }}>
          Warehouse overview
        </Typography>

        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            disabled={isFetching}
            onClick={() => void refetch()}
          >
            Refresh
          </Button>
          {canManageStock && (
            <Button
              variant="contained"
              startIcon={<AddBoxOutlinedIcon />}
              disabled={data.free === 0 || isError}
              onClick={() => setLoadOpen(true)}
            >
              Load pallet
            </Button>
          )}
        </Stack>
      </Stack>

      {isError && (
        <Alert severity="warning">
          Unable to refresh warehouse data. Showing the last successful response.
        </Alert>
      )}

      <Box sx={{ position: 'relative' }}>
        <WarehouseStats capacity={data.capacity} occupied={data.occupied} free={data.free} />
        {isFetching && (
          <LinearProgress sx={{ position: 'absolute', bottom: -8, width: '100%' }} />
        )}
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            lg: 'minmax(0, 2fr) minmax(0, 1fr)',
          },
          gap: 2,
          alignItems: 'start',
        }}
      >
        <WarehouseGrid
          locations={data.locations}
          selectedCode={selectedCode}
          onSelect={setSelectedCode}
        />
        <Stack spacing={1.5}>
          <PalletDetails location={selectedLocation} />
          {canManageStock && selectedLocation && !selectedLocation.is_transfer_point && (
            selectedLocation.is_occupied ? (
              <Button
                variant="outlined"
                color="error"
                startIcon={<RemoveCircleOutlinedIcon />}
                disabled={!selectedLocation.current_pallet || isError}
                onClick={() => setUnloadTarget(selectedLocation)}
                fullWidth
              >
                Unload pallet
              </Button>
            ) : (
              <Button
                variant="contained"
                startIcon={<AddBoxOutlinedIcon />}
                disabled={isError}
                onClick={() => setLoadOpen(true)}
                fullWidth
              >
                Load into {selectedLocation.code}
              </Button>
            )
          )}
        </Stack>
      </Box>

      <Typography variant="caption" color="text.secondary">
        Last updated:{' '}
        {new Date(dataUpdatedAt).toLocaleTimeString()}
      </Typography>

      {canManageStock && loadOpen && (
        <LoadPalletDialog
          locations={data.locations}
          initialLocation={initialLoadLocation}
          onClose={() => setLoadOpen(false)}
          onSuccess={handleSuccess}
        />
      )}
      {canManageStock && unloadTarget && (
        <UnloadPalletDialog
          location={unloadTarget}
          currentLocation={currentUnloadLocation}
          onClose={() => setUnloadTarget(null)}
          onSuccess={handleSuccess}
        />
      )}
      <Snackbar
        open={Boolean(successMessage)}
        autoHideDuration={4000}
        onClose={() => setSuccessMessage('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity="success" variant="filled" onClose={() => setSuccessMessage('')}>
          {successMessage}
        </Alert>
      </Snackbar>
    </Stack>
  )
}
