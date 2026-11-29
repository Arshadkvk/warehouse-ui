export type ManagedUserRole = 'AUDITOR' | 'TECHNICIAN'

export interface CreateUserRequest {
  username: string
  email: string
  password: string
  role: ManagedUserRole
}

export interface UpdateUserRequest {
  email?: string
  role?: ManagedUserRole
  is_active?: boolean
}

export interface ResetPasswordRequest {
  password: string
}
