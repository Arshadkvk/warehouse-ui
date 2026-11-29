import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Stack, TextField,
} from '@mui/material'

import { useCreateUser } from '../hooks/useUsers'
import type { ManagedUserRole } from '../types/users'
import { getApiError } from '../utils/apiError'

interface Props {
  onClose: () => void
  onSuccess: (message: string) => void
}

export default function CreateUserDialog({ onClose, onSuccess }: Props) {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [role, setRole] = useState<ManagedUserRole>('TECHNICIAN')
  const [error, setError] = useState('')
  const mutation = useCreateUser()

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (mutation.isPending) return

    setError('')
    if (!username.trim()) {
      setError('Username is required.')
      return
    }
    if (password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    try {
      await mutation.mutateAsync({ username: username.trim(), email: email.trim(), password, role })
      onSuccess('User created successfully.')
    } catch (err) {
      setError(getApiError(err))
    }
  }

  return (
    <Dialog
      open
      fullWidth
      maxWidth="xs"
      onClose={() => {
        if (!mutation.isPending) onClose()
      }}
    >
      <form onSubmit={handleSubmit}>
        <DialogTitle>Create user</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField
              label="Username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
              fullWidth
              autoComplete="off"
              disabled={mutation.isPending}
            />
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              fullWidth
              disabled={mutation.isPending}
            />
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              fullWidth
              autoComplete="new-password"
              disabled={mutation.isPending}
              helperText="Minimum 8 characters"
            />
            <TextField
              label="Confirm password"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
              fullWidth
              autoComplete="new-password"
              disabled={mutation.isPending}
            />
            <TextField
              select
              label="Role"
              value={role}
              onChange={(event) => setRole(event.target.value as ManagedUserRole)}
              fullWidth
              disabled={mutation.isPending}
            >
              <MenuItem value="AUDITOR">Auditor</MenuItem>
              <MenuItem value="TECHNICIAN">Technician</MenuItem>
            </TextField>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={onClose} disabled={mutation.isPending}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={mutation.isPending}>
            {mutation.isPending ? 'Creating...' : 'Create user'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}
