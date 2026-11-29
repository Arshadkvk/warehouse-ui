import api from './client'

import type { LoginRequest, TokenResponse, User } from '../types/auth'

export async function loginUser(
  credentials: LoginRequest,
): Promise<TokenResponse> {
  const response = await api.post<TokenResponse>('/api/auth/login/', credentials)
  return response.data
}

export async function getCurrentUser(): Promise<User> {
  const response = await api.get<User>('/api/auth/me/')
  return response.data
}
