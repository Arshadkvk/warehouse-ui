import { useState } from 'react'
import type { FormEvent } from 'react'

import { Navigate } from 'react-router-dom'

import {
  Box,
  Card,
  Typography,
  TextField,
  Button,
  Alert,
  Stack,
  IconButton,
  InputAdornment,
  CircularProgress,
} from '@mui/material'

import WarehouseIcon from '@mui/icons-material/Warehouse'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'

import axios from 'axios'

import { useAuth } from '../auth/useAuth'

export default function LoginPage() {

  const { user, login, loading } = useAuth()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const [showPassword, setShowPassword] =
    useState(false)

  const [submitting, setSubmitting] =
    useState(false)

  const [error, setError] = useState('')

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {

    event.preventDefault()

    setError('')
    setSubmitting(true)

    try {

      await login({
        username: username.trim(),
        password,
      })

    } catch (err) {

      if (
        axios.isAxiosError(err) &&
        err.response?.status === 401
      ) {
        setError('Invalid username or password.')
      } else {
        setError(
          'Unable to sign in. Please try again.'
        )
      }

    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <Box sx={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
      }}>
        <CircularProgress />
      </Box>
    )
  }

  if (user) {
    return <Navigate to="/warehouse" replace />
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F1F5F9',
        p: 2,
      }}
    >
      <Card
        variant="outlined"
        sx={{
          width: '100%',
          maxWidth: 420,
          p: { xs: 3, sm: 4 },
        }}
      >
        <Stack spacing={3}>

          <Box
            sx={{
              width: 48,
              height: 48,
              bgcolor: '#142338',
              color: 'white',
              borderRadius: 2,
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <WarehouseIcon />
          </Box>

          <Box>
            <Typography
              variant="h5"
              sx={{ fontWeight: 700 }}
            >
              Welcome back
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              Sign in to your warehouse workspace.
            </Typography>
          </Box>

          {error && (
            <Alert severity="error">
              {error}
            </Alert>
          )}

          <Box
            component="form"
            onSubmit={handleSubmit}
          >
            <Stack spacing={2.5}>

              <TextField
                label="Username"
                value={username}
                onChange={(event) =>
                  setUsername(event.target.value)
                }
                autoComplete="username"
                required
                fullWidth
                disabled={submitting}
              />

              <TextField
                label="Password"
                type={
                  showPassword ? 'text' : 'password'
                }
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                autoComplete="current-password"
                required
                fullWidth
                disabled={submitting}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label={
                            showPassword
                              ? 'Hide password'
                              : 'Show password'
                          }
                          onClick={() =>
                            setShowPassword(
                              !showPassword
                            )
                          }
                          edge="end"
                        >
                          {showPassword
                            ? <VisibilityOff />
                            : <Visibility />
                          }
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                disabled={submitting}
                sx={{
                  textTransform: 'none',
                  py: 1.5,
                }}
              >
                {submitting
                  ? 'Signing in...'
                  : 'Sign in'
                }
              </Button>

            </Stack>
          </Box>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ textAlign: 'center' }}
          >
            Warehouse Management System
          </Typography>

        </Stack>
      </Card>
    </Box>
  )
}
