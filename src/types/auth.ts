export type UserRole =
  | 'ADMIN'
  | 'AUDITOR'
  | 'TECHNICIAN'

export interface User {
  id: number
  username: string
  email: string
  role: UserRole
  is_active: boolean
}

export interface LoginRequest {
  username: string
  password: string
}

export interface TokenResponse {
  access: string
  refresh: string
}
