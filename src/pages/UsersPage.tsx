import { Box, Typography } from '@mui/material'

export default function UsersPage() {
  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700 }}>
        User management
      </Typography>
      <Typography color="text.secondary">
        Manage warehouse users and access permissions.
      </Typography>
    </Box>
  )
}
