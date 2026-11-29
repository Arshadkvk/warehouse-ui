import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { createUser, getUsers, resetPassword, updateUser } from '../api/users'
import type { ResetPasswordRequest, UpdateUserRequest } from '../types/users'

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: ({ signal }) => getUsers(signal),
    refetchOnWindowFocus: true,
  })
}

export function useCreateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createUser,
    retry: false,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })
}

export function useUpdateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateUserRequest }) =>
      updateUser(id, data),
    retry: false,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })
}

export function useResetPassword() {
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: ResetPasswordRequest }) =>
      resetPassword(id, data),
    retry: false,
  })
}
