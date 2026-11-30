import {
  Box,
  ButtonBase,
  Card,
  Typography,
  Stack,
} from '@mui/material'

import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import SwapHorizIcon from '@mui/icons-material/SwapHoriz'
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined'

import type {
  StorageLocation,
} from '../types/warehouse'

interface WarehouseGridProps {
  locations: StorageLocation[]
  selectedCode: string | null
  onSelect: (code: string) => void
}

const columns = ['A', 'B', 'C', 'D', 'E']
const rows = [1, 2, 3, 4, 5]

const legend = [
  {
    label: 'Free',
    color: '#DCFCE7',
    border: '#86EFAC',
  },
  {
    label: 'Occupied',
    color: '#FEE2E2',
    border: '#FCA5A5',
  },
  {
    label: 'Transfer point',
    color: '#DBEAFE',
    border: '#93C5FD',
  },
]

export default function WarehouseGrid({
  locations,
  selectedCode,
  onSelect,
}: WarehouseGridProps) {

  const locationMap = new Map(
    locations.map((location) => [
      location.code,
      location,
    ])
  )

  return (
    <Card
      variant="outlined"
      sx={{ p: { xs: 1, sm: 2 } }}
    >
      <Typography
        variant="h6"
        sx={{ fontWeight: 600, mb: 1 }}
      >
        Storage map
      </Typography>

      <Box
        sx={{
          display: 'grid',

          gridTemplateColumns:
            '20px repeat(5, minmax(0, 1fr))',

          gap: { xs: 0.5, sm: 1 },

          alignItems: 'center',
        }}
      >

        {/* Empty top-left corner */}

        <Box />

        {/* Column labels */}

        {columns.map((column) => (
          <Typography
            key={column}
            sx={{ textAlign: 'center', fontWeight: 600 }}
            color="text.secondary"
          >
            {column}
          </Typography>
        ))}

        {/* Warehouse rows and cells */}

        {rows.map((row) => (

          <Box
            key={row}
            sx={{ display: 'contents' }}
          >

            <Typography
              color="text.secondary"
              sx={{ textAlign: 'center', fontWeight: 600 }}
            >
              {row}
            </Typography>

            {columns.map((column) => {

              const code = `${column}${row}`

              const location =
                locationMap.get(code)

              if (!location) {
                return (
                  <Box
                    key={code}
                    sx={{
                      minHeight: 56,
                      border: '1px dashed #CBD5E1',
                      borderRadius: 2,
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <Typography variant="caption">
                      N/A
                    </Typography>
                  </Box>
                )
              }

              const isTransfer =
                location.is_transfer_point

              const isOccupied =
                location.is_occupied

              const isSelected =
                selectedCode === code

              const background = isTransfer
                ? '#DBEAFE'
                : isOccupied
                  ? '#FEE2E2'
                  : '#DCFCE7'

              const borderColor = isTransfer
                ? '#93C5FD'
                : isOccupied
                  ? '#FCA5A5'
                  : '#86EFAC'

              const textColor = isTransfer
                ? '#1D4ED8'
                : isOccupied
                  ? '#991B1B'
                  : '#166534'

              const status = isTransfer
                ? 'Transfer'
                : isOccupied
                  ? 'Occupied'
                  : 'Free'

              const Icon = isTransfer
                ? SwapHorizIcon
                : isOccupied
                  ? Inventory2OutlinedIcon
                  : CheckCircleOutlinedIcon

              return (
                <ButtonBase
                  key={code}
                  onClick={() => onSelect(code)}

                  aria-label={`${code}, ${status}`}
                  aria-pressed={isSelected}

                  data-testid={`cell-${code}`}
                  data-status={
                    location.is_transfer_point
                      ? 'transfer'
                      : location.is_occupied
                        ? 'occupied'
                        : 'free'
                  }

                  sx={{
                    width: '100%',

                    minHeight: {
                      xs: 56,
                      sm: 68,
                      lg: 72,
                    },

                    display: 'flex',
                    flexDirection: 'column',
                    gap: 0.5,

                    bgcolor: background,
                    color: textColor,

                    border: '2px solid',

                    borderColor: isSelected
                      ? '#2563EB'
                      : borderColor,

                    borderRadius: 2,

                    '&:hover': {
                      filter: 'brightness(0.96)',
                    },

                    '&.Mui-focusVisible': {
                      outline: '3px solid #2563EB',
                      outlineOffset: 2,
                    },
                  }}
                >
                  <Icon
                    sx={{
                      fontSize: {
                        xs: 18,
                        sm: 26,
                      },
                    }}
                  />

                  <Typography
                    sx={{ fontWeight: 700, fontSize: { xs: 12, sm: 16 } }}
                  >
                    {code}
                  </Typography>

                  <Typography
                    sx={{ fontSize: { xs: 9, sm: 12 } }}
                  >
                    {status}
                  </Typography>

                </ButtonBase>
              )
            })}
          </Box>
        ))}
      </Box>

      {/* Map legend */}

      <Stack
        direction="row"
        spacing={2}
        useFlexGap
        sx={{ mt: 1.5, flexWrap: 'wrap', justifyContent: 'center' }}
      >
        {legend.map((item) => (
          <Stack
            key={item.label}
            direction="row"
            spacing={1}
            sx={{ alignItems: 'center' }}
          >
            <Box
              sx={{
                width: 14,
                height: 14,
                bgcolor: item.color,
                border: `1px solid ${item.border}`,
                borderRadius: 0.5,
              }}
            />

            <Typography variant="caption">
              {item.label}
            </Typography>
          </Stack>
        ))}
      </Stack>

    </Card>
  )
}
