import { useCallback, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import { getCurrentUser, loginUser } from '../api/auth'
import type { LoginRequest, User } from '../types/auth'
import { AuthContext } from './AuthContext'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const queryClient = useQueryClient()

  const logout = useCallback(() => {
    sessionStorage.removeItem('access_token')
    sessionStorage.removeItem('refresh_token')
    queryClient.clear()
    setUser(null)
  }, [queryClient])

  useEffect(() => {
    let cancelled = false

    const initializeAuth = async () => {
      const token = sessionStorage.getItem('access_token')

      try {
        if (token) {
          const currentUser = await getCurrentUser()
          if (!cancelled) {
            setUser(currentUser)
          }
        }
      } catch {
        // Keep stored tokens after a temporary connection failure.
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void initializeAuth()
    window.addEventListener('session-expired', logout)

    return () => {
      cancelled = true
      window.removeEventListener('session-expired', logout)
    }
  }, [logout])

  const login = async (credentials: LoginRequest) => {
    try {
      const tokens = await loginUser(credentials)
      sessionStorage.setItem('access_token', tokens.access)
      sessionStorage.setItem('refresh_token', tokens.refresh)

      const currentUser = await getCurrentUser()
      queryClient.clear()
      setUser(currentUser)
    } catch (error) {
      logout()
      throw error
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
