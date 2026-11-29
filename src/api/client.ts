import axios from 'axios'
import type { InternalAxiosRequestConfig } from 'axios'

interface AuthRequestConfig extends InternalAxiosRequestConfig {
  retriedAfterRefresh?: boolean
  sessionRefreshToken?: string | null
}

let pendingRefresh: { token: string; request: Promise<string> } | undefined

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config: AuthRequestConfig) => {
  const token = sessionStorage.getItem('access_token')
  const refreshToken = sessionStorage.getItem('refresh_token')

  if (config.retriedAfterRefresh && config.sessionRefreshToken !== refreshToken) {
    throw new axios.CanceledError('The session changed.')
  }
  config.sessionRefreshToken = refreshToken

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

function refreshAccessToken(token: string): Promise<string> {
  if (pendingRefresh?.token === token) return pendingRefresh.request

  const request = axios.post<{ access: string }>(
    '/api/auth/refresh/',
    { refresh: token },
    { baseURL: api.defaults.baseURL, timeout: api.defaults.timeout },
  ).then(({ data }) => {
    if (sessionStorage.getItem('refresh_token') === token) {
      sessionStorage.setItem('access_token', data.access)
    }
    return data.access
  }).finally(() => {
    if (pendingRefresh?.request === request) pendingRefresh = undefined
  })

  pendingRefresh = { token, request }
  return request
}

api.interceptors.response.use(undefined, async (error: unknown) => {
  if (!axios.isAxiosError(error) || error.response?.status !== 401) throw error

  const config: AuthRequestConfig | undefined = error.config
  if (!config || config.url === '/api/auth/login/' || config.url === '/api/auth/refresh/') {
    throw error
  }

  const accessToken = sessionStorage.getItem('access_token')
  const refreshToken = sessionStorage.getItem('refresh_token')
  if (!accessToken || config.sessionRefreshToken !== refreshToken) throw error

  if (config.retriedAfterRefresh || !refreshToken) {
    if (config.headers.Authorization === `Bearer ${accessToken}`) {
      window.dispatchEvent(new Event('session-expired'))
    }
    throw error
  }

  config.retriedAfterRefresh = true
  if (config.headers.Authorization === `Bearer ${accessToken}`) {
    try {
      await refreshAccessToken(refreshToken)
    } catch (refreshError) {
      if (
        axios.isAxiosError(refreshError) &&
        [400, 401, 403].includes(refreshError.response?.status ?? 0) &&
        sessionStorage.getItem('refresh_token') === refreshToken
      ) {
        window.dispatchEvent(new Event('session-expired'))
      }
      throw refreshError
    }
  }

  if (sessionStorage.getItem('refresh_token') !== refreshToken) throw error
  return api.request(config)
})

export default api
