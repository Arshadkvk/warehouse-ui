import { useState } from 'react'

import {
  Box,
  Stack,
  Typography,
  Button,
  Card,
  TextField,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Chip,
  Alert,
  CircularProgress,
  Snackbar,
  Avatar,
} from '@mui/material'

import PersonAddIcon from '@mui/icons-material/PersonAdd'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import LockResetIcon from '@mui/icons-material/LockReset'
import RefreshIcon from '@mui/icons-material/Refresh'

import { useUsers } from '../hooks/useUsers'

import CreateUserDialog from '../components/CreateUserDialog'
import EditUserDialog from '../components/EditUserDialog'
import ResetPasswordDialog from '../components/ResetPasswordDialog'

import type { User } from '../types/auth'

export default function UsersPage() {

  const [search, setSearch] = useState('')

  const [createOpen, setCreateOpen] =
    useState(false)

  const [editUser, setEditUser] =
    useState<User | null>(null)

  const [resetUser, setResetUser] =
    useState<User | null>(null)

  const [successMessage, setSuccessMessage] =
    useState('')

  const {
    data,
    isPending,
    isError,
    isFetching,
    refetch,
  } = useUsers()

  const handleSuccess = (message: string) => {

    setCreateOpen(false)
    setEditUser(null)
    setResetUser(null)
    setSuccessMessage(message)
  }

  if (isPending) {
    return (
      <Box
        sx={{
          minHeight: 300,
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <CircularProgress />
      </Box>
    )
  }

  if (!data) {
    return (
      <Alert
        severity="error"
        action={
          <Button
            color="inherit"
            onClick={() => void refetch()}
          >
            Retry
          </Button>
        }
      >
        Unable to load users.
      </Alert>
    )
  }

  const activeUsers = data.filter(
    (user) => user.is_active
  ).length

  const filteredUsers = data.filter((user) => {

    const query = search.trim().toLowerCase()

    return (
      user.username.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.role.toLowerCase().includes(query)
    )
  })

  const stats = [
    {
      label: 'Total users',
      value: data.length,
      color: 'primary.main',
    },
    {
      label: 'Active users',
      value: activeUsers,
      color: 'success.main',
    },
    {
      label: 'Disabled users',
      value: data.length - activeUsers,
      color: 'error.main',
    },
  ]

  return (
    <Stack spacing={3}>

      {/* Page header */}

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        sx={{ justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' } }}
        spacing={2}
      >

        <Box>

          <Typography
            variant="h4"
            sx={{ fontWeight: 700,
              fontSize: { xs: 24, sm: 32 },
            }}
          >
            User management
          </Typography>

          <Typography color="text.secondary">
            Manage warehouse users and permissions.
          </Typography>

        </Box>

        <Stack direction="row" spacing={1}>

          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            disabled={isFetching}
            onClick={() => void refetch()}
          >
            Refresh
          </Button>

          <Button
            variant="contained"
            startIcon={<PersonAddIcon />}
            disabled={isError}
            onClick={() => setCreateOpen(true)}
          >
            Add user
          </Button>

        </Stack>

      </Stack>

      {isError && (
        <Alert severity="warning">
          Unable to refresh user information.
          Showing the last successful response.
        </Alert>
      )}

      {/* Summary cards */}

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(3, minmax(0, 1fr))',
          },
          gap: 2,
        }}
      >

        {stats.map((item) => (

          <Card
            key={item.label}
            variant="outlined"
            sx={{ p: 3 }}
          >

            <Typography
              variant="body2"
              color="text.secondary"
            >
              {item.label}
            </Typography>

            <Typography
              variant="h4"
              color={item.color}
              sx={{ mt: 1, fontWeight: 700 }}
            >
              {item.value}
            </Typography>

          </Card>

        ))}

      </Box>

      {/* User table */}

      <Card variant="outlined">

        <Box sx={{ p: 3 }}>

          <TextField
            label="Search users"
            placeholder="Username, email or role"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            size="small"
            fullWidth
            sx={{ maxWidth: 400 }}
          />

        </Box>

        <TableContainer>

          <Table sx={{ minWidth: 800 }}>

            <TableHead sx={{ bgcolor: '#F8FAFC' }}>

              <TableRow>
                <TableCell>User</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>

            </TableHead>

            <TableBody>

              {filteredUsers.map((user) => (

                <TableRow key={user.id} hover>

                  <TableCell>

                    <Stack
                      direction="row"
                      spacing={1.5}
                      sx={{ alignItems: 'center' }}
                    >

                      <Avatar
                        sx={{
                          bgcolor: '#DBEAFE',
                          color: '#2563EB',
                          width: 36,
                          height: 36,
                        }}
                      >
                        {user.username
                          .charAt(0)
                          .toUpperCase()}
                      </Avatar>

                      <Typography sx={{ fontWeight: 600 }}>
                        {user.username}
                      </Typography>

                    </Stack>

                  </TableCell>

                  <TableCell>
                    {user.email || '—'}
                  </TableCell>

                  <TableCell>

                    <Chip
                      label={user.role}
                      size="small"
                      color={
                        user.role === 'ADMIN'
                          ? 'primary'
                          : 'default'
                      }
                      variant="outlined"
                    />

                  </TableCell>

                  <TableCell>

                    <Chip
                      label={
                        user.is_active
                          ? 'Active'
                          : 'Disabled'
                      }
                      color={
                        user.is_active
                          ? 'success'
                          : 'error'
                      }
                      size="small"
                    />

                  </TableCell>

                  <TableCell>

                    {user.role === 'ADMIN' ? (

                      <Typography
                        variant="caption"
                        color="text.secondary"
                      >
                        Protected account
                      </Typography>

                    ) : (

                      <Stack
                        direction="row"
                        spacing={1}
                      >

                        <Button
                          size="small"
                          startIcon={<EditOutlinedIcon />}
                          disabled={isError}
                          onClick={() =>
                            setEditUser(user)
                          }
                        >
                          Edit
                        </Button>

                        <Button
                          size="small"
                          color="secondary"
                          startIcon={<LockResetIcon />}
                          disabled={isError}
                          onClick={() =>
                            setResetUser(user)
                          }
                        >
                          Reset password
                        </Button>

                      </Stack>

                    )}

                  </TableCell>

                </TableRow>

              ))}

              {filteredUsers.length === 0 && (

                <TableRow>

                  <TableCell
                    colSpan={5}
                    align="center"
                    sx={{ py: 4 }}
                  >
                    No users found.
                  </TableCell>

                </TableRow>

              )}

            </TableBody>

          </Table>

        </TableContainer>

      </Card>

      {/* Create user dialog */}

      {createOpen && (
        <CreateUserDialog
          onClose={() => setCreateOpen(false)}
          onSuccess={handleSuccess}
        />
      )}

      {/* Edit user dialog */}

      {editUser && (
        <EditUserDialog
          user={editUser}
          onClose={() => setEditUser(null)}
          onSuccess={handleSuccess}
        />
      )}

      {/* Reset password dialog */}

      {resetUser && (
        <ResetPasswordDialog
          user={resetUser}
          onClose={() => setResetUser(null)}
          onSuccess={handleSuccess}
        />
      )}

      {/* Success notification */}

      <Snackbar
        open={Boolean(successMessage)}
        autoHideDuration={4000}
        onClose={() => setSuccessMessage('')}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
      >

        <Alert
          severity="success"
          variant="filled"
          onClose={() => setSuccessMessage('')}
        >
          {successMessage}
        </Alert>

      </Snackbar>

    </Stack>
  )
}
