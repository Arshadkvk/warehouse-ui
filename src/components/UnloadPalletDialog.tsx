import { useState } from 'react'
import {
  Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, Typography,
} from '@mui/material'

import { useUnloadPallet } from '../hooks/useWarehouseOperations'
import type { StorageLocation } from '../types/warehouse'
import { getApiError } from '../utils/apiError'

interface UnloadPalletDialogProps {
  location: StorageLocation
  currentLocation: StorageLocation | null
  onClose: () => void
  onSuccess: (message: string) => void
}

export default function UnloadPalletDialog({
  location,
  currentLocation,
  onClose,
  onSuccess,
}: UnloadPalletDialogProps) {
  const [error, setError] = useState('')
  const mutation = useUnloadPallet()
  const pallet = location.current_pallet
  const locationChanged = !pallet || currentLocation?.current_pallet?.id !== pallet.id

  const handleUnload = async () => {
    if (!pallet || locationChanged || mutation.isPending) return

    setError('')
    try {
      const response = await mutation.mutateAsync({
        location: location.code,
        pallet_id: pallet.id,
      })
      onSuccess(response.message)
    } catch (err) {
      setError(getApiError(err))
    }
  }

  return (
    <Dialog
      open
      fullWidth
      maxWidth="xs"
      onClose={() => {
        if (!mutation.isPending) onClose()
      }}
    >
      <DialogTitle>Unload pallet</DialogTitle>
      <DialogContent>
        <Stack spacing={2}>
          {error && <Alert severity="error">{error}</Alert>}
          {locationChanged && !mutation.isPending && (
            <Alert severity="warning">
              The pallet at this location has changed. Close this dialog and select the location again.
            </Alert>
          )}
          <Box sx={{ bgcolor: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 2, p: 2 }}>
            <Stack spacing={1.5}>
              <Typography><strong>Location:</strong> {location.code}</Typography>
              <Typography><strong>Pallet number:</strong> {pallet?.pallet_number}</Typography>
              <Typography><strong>Product:</strong> {pallet?.product_name}</Typography>
              <Typography><strong>Quantity:</strong> {pallet?.quantity}</Typography>
            </Stack>
          </Box>
          <Alert severity="warning">
            The pallet will be transferred to A1 and removed from warehouse stock.
            This storage location will become available.
          </Alert>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose} disabled={mutation.isPending}>Cancel</Button>
        <Button
          variant="contained"
          color="error"
          onClick={() => void handleUnload()}
          disabled={mutation.isPending || locationChanged}
        >
          {mutation.isPending ? 'Unloading...' : 'Confirm unload'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
