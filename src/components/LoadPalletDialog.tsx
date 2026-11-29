import { useState } from 'react'

import type { FormEvent } from 'react'

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
  MenuItem,
  Alert,
  Typography,
} from '@mui/material'

import { useLoadPallet } from '../hooks/useWarehouseOperations'
import { getApiError } from '../utils/apiError'

import type {
  StorageLocation,
} from '../types/warehouse'

interface LoadPalletDialogProps {
  locations: StorageLocation[]
  initialLocation: string
  onClose: () => void
  onSuccess: (message: string) => void
}

export default function LoadPalletDialog({
  locations,
  initialLocation,
  onClose,
  onSuccess,
}: LoadPalletDialogProps) {

  const [palletNumber, setPalletNumber] =
    useState('')

  const [barcode, setBarcode] =
    useState('')

  const [productName, setProductName] =
    useState('')

  const [quantity, setQuantity] =
    useState('')

  const [destination, setDestination] =
    useState(initialLocation)

  const [error, setError] =
    useState('')

  const mutation = useLoadPallet()

  const freeLocations = locations.filter(
    (location) =>
      !location.is_transfer_point &&
      !location.is_occupied
  )

  const destinationAvailable =
    freeLocations.some(
      (location) =>
        location.code === destination
    )

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {

    event.preventDefault()

    if (mutation.isPending) return

    setError('')

    const parsedQuantity = Number(quantity)

    if (
      !palletNumber.trim() ||
      !barcode.trim() ||
      !productName.trim()
    ) {
      setError('Please complete all required fields.')
      return
    }

    if (
      !Number.isInteger(parsedQuantity) ||
      parsedQuantity <= 0 ||
      parsedQuantity > 2147483647
    ) {
      setError('Quantity must be a valid positive integer.')
      return
    }

    if (!destinationAvailable) {
      setError('Please select an available storage location.')
      return
    }

    try {

      const response = await mutation.mutateAsync({
        pallet_number: palletNumber.trim(),
        barcode: barcode.trim(),
        product_name: productName.trim(),
        quantity: parsedQuantity,
        destination,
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
      maxWidth="sm"
      onClose={() => {
        if (!mutation.isPending) onClose()
      }}
    >

      <form onSubmit={handleSubmit}>

        <DialogTitle>
          Load pallet
        </DialogTitle>

        <DialogContent>

          <Stack spacing={2.5} sx={{ pt: 1 }}>

            <Typography color="text.secondary">
              Transfer a new pallet from A1
              to an available storage location.
            </Typography>

            {error && (
              <Alert severity="error">
                {error}
              </Alert>
            )}

            {!destinationAvailable && destination && (
              <Alert severity="warning">
                The selected location is no longer
                available. Choose another location.
              </Alert>
            )}

            {freeLocations.length === 0 && (
              <Alert severity="warning">
                No storage locations are available.
              </Alert>
            )}

            <TextField
              label="Pallet number"
              value={palletNumber}
              onChange={(event) =>
                setPalletNumber(event.target.value)
              }
              required
              fullWidth
              disabled={mutation.isPending}
              slotProps={{
                htmlInput: { maxLength: 50 },
              }}
            />

            <TextField
              label="Barcode"
              value={barcode}
              onChange={(event) =>
                setBarcode(event.target.value)
              }
              required
              fullWidth
              disabled={mutation.isPending}
              slotProps={{
                htmlInput: { maxLength: 100 },
              }}
            />

            <TextField
              label="Product name"
              value={productName}
              onChange={(event) =>
                setProductName(event.target.value)
              }
              required
              fullWidth
              disabled={mutation.isPending}
              slotProps={{
                htmlInput: { maxLength: 200 },
              }}
            />

            <TextField
              label="Quantity"
              type="number"
              value={quantity}
              onChange={(event) =>
                setQuantity(event.target.value)
              }
              required
              fullWidth
              disabled={mutation.isPending}
              slotProps={{
                htmlInput: {
                  min: 1,
                  max: 2147483647,
                  step: 1,
                },
              }}
            />

            <TextField
              select
              label="Destination location"
              value={
                destinationAvailable
                  ? destination
                  : ''
              }
              onChange={(event) =>
                setDestination(event.target.value)
              }
              required
              fullWidth
              disabled={mutation.isPending}
            >
              {freeLocations.map((location) => (
                <MenuItem
                  key={location.code}
                  value={location.code}
                >
                  {location.code} — Available
                </MenuItem>
              ))}
            </TextField>

          </Stack>

        </DialogContent>

        <DialogActions sx={{ p: 3 }}>

          <Button
            onClick={onClose}
            disabled={mutation.isPending}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={
              mutation.isPending ||
              !destinationAvailable
            }
          >
            {mutation.isPending
              ? 'Loading pallet...'
              : 'Load pallet'}
          </Button>

        </DialogActions>

      </form>

    </Dialog>
  )
}
