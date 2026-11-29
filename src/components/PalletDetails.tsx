import { Alert, Box, Card, Chip, Divider, Stack, Typography } from '@mui/material'

import type { StorageLocation } from '../types/warehouse'

interface PalletDetailsProps {
  location: StorageLocation | null
}

function DetailRow({ label, value }: { label: string; value: string | number }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Typography sx={{ fontWeight: 500, overflowWrap: 'anywhere' }}>
        {value}
      </Typography>
    </Box>
  )
}

export default function PalletDetails({ location }: PalletDetailsProps) {
  if (!location) {
    return (
      <Card variant="outlined" sx={{ p: 2 }}>
        <Typography variant="body2" color="text.secondary">
          Select a cell to view its details.
        </Typography>
      </Card>
    )
  }

  const pallet = location.current_pallet

  return (
    <Card variant="outlined" sx={{ p: 2 }}>
      <Stack spacing={1.5}>
        <Stack
          direction="row"
          sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Location {location.code}
          </Typography>
          <Chip
            size="small"
            label={location.is_transfer_point ? 'Transfer point' : location.is_occupied ? 'Occupied' : 'Free'}
            color={location.is_transfer_point ? 'primary' : location.is_occupied ? 'error' : 'success'}
            variant="outlined"
          />
        </Stack>

        <Divider />

        {location.is_transfer_point ? (
          <Alert severity="info">
            A1 is the transfer point where pallets enter and leave the warehouse.
            Permanent storage is prohibited here.
          </Alert>
        ) : pallet ? (
          <>
            <DetailRow label="Pallet number" value={pallet.pallet_number} />
            <DetailRow label="Barcode" value={pallet.barcode} />
            <DetailRow label="Product name" value={pallet.product_name} />
            <DetailRow label="Quantity" value={pallet.quantity} />
            <DetailRow label="Loaded at" value={new Date(pallet.loaded_at).toLocaleString()} />
          </>
        ) : location.is_occupied ? (
          <Alert severity="warning">Pallet details are unavailable.</Alert>
        ) : (
          <Alert severity="success">This location is available for storing a new pallet.</Alert>
        )}
      </Stack>
    </Card>
  )
}
