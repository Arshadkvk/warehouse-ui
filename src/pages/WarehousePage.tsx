import { Box, Button, Card, Chip, Stack, Typography } from '@mui/material'

import { useAuth } from '../auth/useAuth'

export default function WarehousePage() {
  const { user, logout } = useAuth()

  return (
    <Box sx={{ p: 3 }}>
      <Card variant="outlined" sx={{ p: 3 }}>
        <Stack spacing={2}>
          <Typography variant="h5">Warehouse Management</Typography>
          <Typography>Welcome, {user?.username}</Typography>
          <Box>
            <Chip label={user?.role} color="primary" />
          </Box>
          <Typography color="text.secondary">
            You have successfully logged in.
          </Typography>
          <Button variant="outlined" onClick={logout}>
            Logout
          </Button>
        </Stack>
      </Card>
    </Box>
  )
}
