import api from './client'

import type { User } from '../types/auth'
import type { CreateUserRequest, ResetPasswordRequest, UpdateUserRequest } from '../types/users'

export async function getUsers(signal?: AbortSignal): Promise<User[]> {
  const response = await api.get<User[]>('/api/users/', { signal })
  return response.data
}

export async function createUser(data: CreateUserRequest): Promise<User> {
  const response = await api.post<User>('/api/users/', data)
  return response.data
}

export async function updateUser(id: number, data: UpdateUserRequest): Promise<User> {
  const response = await api.patch<User>(`/api/users/${id}/`, data)
  return response.data
}

export async function resetPassword(id: number, data: ResetPasswordRequest): Promise<void> {
  await api.post(`/api/users/${id}/reset-password/`, data)
}
