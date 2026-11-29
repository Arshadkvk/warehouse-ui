import { Box, Card, Typography } from '@mui/material'

export default function WarehousePage() {
  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700 }}>
        Warehouse overview
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
        Monitor and manage warehouse storage locations.
      </Typography>
      <Card variant="outlined" sx={{ p: 3 }}>
        <Typography variant="h6">Storage map</Typography>
        <Typography color="text.secondary">
          Warehouse grid will be displayed here.
        </Typography>
      </Card>
    </Box>
  )
}
