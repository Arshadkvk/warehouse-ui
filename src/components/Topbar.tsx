import MenuIcon from '@mui/icons-material/Menu'
import { AppBar, Box, Chip, IconButton, Toolbar, Typography } from '@mui/material'
import { useLocation } from 'react-router-dom'

import { useAuth } from '../auth/useAuth'
import { navigationItems } from '../config/navigation'

interface TopbarProps {
  onMenuClick: () => void
}

export default function Topbar({ onMenuClick }: TopbarProps) {
  const { user } = useAuth()
  const location = useLocation()
  const currentPage = navigationItems.find((item) => item.path === location.pathname)

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: 'white',
        color: '#0F172A',
        borderBottom: '1px solid #E2E8F0',
      }}
    >
      <Toolbar>
        <IconButton
          edge="start"
          aria-label="Open navigation menu"
          onClick={onMenuClick}
          sx={{ mr: 2, display: { md: 'none' } }}
        >
          <MenuIcon />
        </IconButton>

        <Typography variant="h6" sx={{ fontSize: 17, fontWeight: 600 }}>
          {currentPage?.label || 'Warehouse'}
        </Typography>

        <Box sx={{ flexGrow: 1 }} />
        <Chip label={user?.role} size="small" color="primary" variant="outlined" />
      </Toolbar>
    </AppBar>
  )
}
