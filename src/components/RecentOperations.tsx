import AddBoxOutlinedIcon from '@mui/icons-material/AddBoxOutlined'
import RemoveCircleOutlinedIcon from '@mui/icons-material/RemoveCircleOutlined'
import { Box, Card, Chip, Divider, Stack, Typography } from '@mui/material'

import type { RecentOperation } from '../types/dashboard'

interface RecentOperationsProps {
  operations: RecentOperation[]
}

export default function RecentOperations({ operations }: RecentOperationsProps) {
  return (
    <Card variant="outlined" sx={{ p: 3 }}>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
        Recent warehouse operations
      </Typography>
      <Stack spacing={2} divider={<Divider />}>
        {operations.map((operation) => {
          const isLoad = operation.operation_type === 'LOAD'
          return (
            <Stack key={operation.id} direction="row" spacing={2} sx={{ alignItems: 'center' }}>
              <Box
                sx={{
                  bgcolor: isLoad ? '#DCFCE7' : '#FEE2E2',
                  color: isLoad ? '#15803D' : '#B91C1C',
                  p: 1.5,
                  borderRadius: 2,
                  display: 'flex',
                }}
              >
                {isLoad ? <AddBoxOutlinedIcon /> : <RemoveCircleOutlinedIcon />}
              </Box>
              <Box sx={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }}>
                <Typography sx={{ fontWeight: 600 }}>
                  {isLoad ? 'Pallet loaded' : 'Pallet unloaded'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {operation.pallet_number} · {operation.location}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                  By {operation.performed_by}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {new Date(operation.created_at).toLocaleString()}
                </Typography>
              </Box>
              <Chip
                label={operation.operation_type}
                color={isLoad ? 'success' : 'error'}
                size="small"
                variant="outlined"
              />
            </Stack>
          )
        })}
        {operations.length === 0 && (
          <Typography color="text.secondary">No warehouse operations recorded.</Typography>
        )}
      </Stack>
    </Card>
  )
}
