import { Box, Typography } from '@mui/material'

export default function ShuttlePage() {
  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700 }}>
        Shuttle monitoring
      </Typography>
      <Typography color="text.secondary">
        Monitor shuttle status and battery level.
      </Typography>
    </Box>
  )
}
