import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography,
} from '@mui/material'

import { useResetPassword } from '../hooks/useUsers'
import type { User } from '../types/auth'
import { getApiError } from '../utils/apiError'

interface Props {
  user: User
  onClose: () => void
  onSuccess: (message: string) => void
}

export default function ResetPasswordDialog({ user, onClose, onSuccess }: Props) {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const mutation = useResetPassword()
  const canSubmit = !mutation.isPending && user.role !== 'ADMIN'

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canSubmit) return

    setError('')
    if (password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    try {
      await mutation.mutateAsync({ id: user.id, data: { password } })
      onSuccess('Password reset successfully.')
    } catch (err) {
      setError(getApiError(err))
    }
  }

  return (
    <Dialog open fullWidth maxWidth="xs" onClose={() => {
      if (!mutation.isPending) onClose()
    }}>
      <form onSubmit={handleSubmit}>
        <DialogTitle>Reset password</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <Typography color="text.secondary">
              Set a new password for {user.username}.
            </Typography>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField
              label="New password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              fullWidth
              autoComplete="new-password"
              disabled={!canSubmit}
            />
            <TextField
              label="Confirm password"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
              fullWidth
              autoComplete="new-password"
              disabled={!canSubmit}
            />
            <Alert severity="warning">
              This change invalidates the user's previous password.
            </Alert>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={onClose} disabled={mutation.isPending}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={!canSubmit}>
            {mutation.isPending ? 'Resetting...' : 'Reset password'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}
