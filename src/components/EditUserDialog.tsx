import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle,
  FormControlLabel, MenuItem, Stack, Switch, TextField,
} from '@mui/material'

import { useUpdateUser } from '../hooks/useUsers'
import type { User } from '../types/auth'
import type { ManagedUserRole } from '../types/users'
import { getApiError } from '../utils/apiError'

interface Props {
  user: User
  onClose: () => void
  onSuccess: (message: string) => void
}

export default function EditUserDialog({ user, onClose, onSuccess }: Props) {
  const [email, setEmail] = useState(user.email)
  const [role, setRole] = useState<ManagedUserRole>(
    user.role === 'AUDITOR' ? 'AUDITOR' : 'TECHNICIAN',
  )
  const [isActive, setIsActive] = useState(user.is_active)
  const [error, setError] = useState('')
  const mutation = useUpdateUser()
  const canSubmit = !mutation.isPending && user.role !== 'ADMIN'

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canSubmit) return

    setError('')
    try {
      await mutation.mutateAsync({
        id: user.id,
        data: { email: email.trim(), role, is_active: isActive },
      })
      onSuccess('User updated successfully.')
    } catch (err) {
      setError(getApiError(err))
    }
  }

  return (
    <Dialog open fullWidth maxWidth="xs" onClose={() => {
      if (!mutation.isPending) onClose()
    }}>
      <form onSubmit={handleSubmit}>
        <DialogTitle>Edit user</DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ pt: 1 }}>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField label="Username" value={user.username} disabled fullWidth />
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              fullWidth
              disabled={!canSubmit}
            />
            <TextField
              select
              label="Role"
              value={role}
              onChange={(event) => setRole(event.target.value as ManagedUserRole)}
              fullWidth
              disabled={!canSubmit}
            >
              <MenuItem value="AUDITOR">Auditor</MenuItem>
              <MenuItem value="TECHNICIAN">Technician</MenuItem>
            </TextField>
            <FormControlLabel
              label="Account active"
              control={
                <Switch
                  checked={isActive}
                  onChange={(event) => setIsActive(event.target.checked)}
                  disabled={!canSubmit}
                />
              }
            />
            {!isActive && (
              <Alert severity="warning">
                This user will lose access to the warehouse application.
              </Alert>
            )}
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={onClose} disabled={mutation.isPending}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={!canSubmit}>
            {mutation.isPending ? 'Saving...' : 'Save changes'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}
