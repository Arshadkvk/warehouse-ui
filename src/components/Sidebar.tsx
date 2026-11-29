import LogoutIcon from '@mui/icons-material/Logout'
import WarehouseIcon from '@mui/icons-material/Warehouse'
import {
  Avatar,
  Box,
  Button,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material'
import { NavLink, useLocation } from 'react-router-dom'

import { useAuth } from '../auth/useAuth'
import { navigationItems } from '../config/navigation'

interface SidebarProps {
  onNavigate?: () => void
}

export default function Sidebar({ onNavigate }: SidebarProps) {
  const { user, logout } = useAuth()
  const location = useLocation()
  const allowedItems = navigationItems.filter(
    (item) => user && item.roles.includes(user.role),
  )

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: '#142338',
        color: 'white',
      }}
    >
      <Stack direction="row" spacing={1.5} sx={{ p: 3, alignItems: 'center' }}>
        <Box sx={{ bgcolor: '#2563EB', borderRadius: 2, p: 1, display: 'flex' }}>
          <WarehouseIcon />
        </Box>
        <Box>
          <Typography sx={{ fontWeight: 700 }}>Warehouse</Typography>
          <Typography variant="caption" color="#94A3B8">
            Management System
          </Typography>
        </Box>
      </Stack>

      <Typography
        variant="caption"
        sx={{ px: 3, mt: 2, mb: 1, color: '#94A3B8', letterSpacing: 1 }}
      >
        WORKSPACE
      </Typography>

      <List sx={{ px: 1.5 }}>
        {allowedItems.map((item) => {
          const Icon = item.icon
          const active = location.pathname === item.path

          return (
            <ListItemButton
              key={item.path}
              component={NavLink}
              to={item.path}
              selected={active}
              onClick={onNavigate}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                color: '#CBD5E1',
                '&.Mui-selected': { bgcolor: '#294462', color: 'white' },
                '&.Mui-selected:hover': { bgcolor: '#294462' },
                '&:hover': { bgcolor: '#24364D' },
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 38 }}>
                <Icon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          )
        })}
      </List>

      <Box sx={{ flexGrow: 1 }} />
      <Divider sx={{ borderColor: '#334155' }} />

      <Box sx={{ p: 2 }}>
        <Stack direction="row" spacing={1.5} sx={{ mb: 2, alignItems: 'center' }}>
          <Avatar sx={{ bgcolor: '#334155' }}>
            {user?.username.charAt(0).toUpperCase()}
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography noWrap sx={{ fontWeight: 600, fontSize: 14 }}>
              {user?.username}
            </Typography>
            <Typography variant="caption" color="#94A3B8">
              {user?.role}
            </Typography>
          </Box>
        </Stack>

        <Button
          fullWidth
          startIcon={<LogoutIcon />}
          onClick={logout}
          sx={{ color: '#CBD5E1', justifyContent: 'flex-start' }}
        >
          Sign out
        </Button>
      </Box>
    </Box>
  )
}
