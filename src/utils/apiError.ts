import axios from 'axios'

export function getApiError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return 'Unable to connect to the server. Check the warehouse state before trying again.'
    }

    const { status, data } = error.response

    if (status === 401) {
      return 'Your session has expired. Please sign in again.'
    }

    if (status === 403) {
      return 'You do not have permission to perform this operation.'
    }

    if (data && typeof data === 'object') {
      if (typeof data.detail === 'string') {
        return data.detail
      }

      if (typeof data.message === 'string') {
        return data.message
      }

      const messages = Object.entries(data)
        .map(([field, value]) => {
          const label = field.replace(/_/g, ' ')

          if (Array.isArray(value)) {
            return `${label}: ${value.join(', ')}`
          }

          if (typeof value === 'string') {
            return `${label}: ${value}`
          }

          return ''
        })
        .filter(Boolean)

      if (messages.length > 0) {
        return messages.join(' ')
      }
    }

    if (status === 409) {
      return 'Warehouse state has changed. Refresh and try again.'
    }

    if (status === 503) {
      return 'Warehouse is temporarily unavailable. Please try again.'
    }
  }

  return 'Something went wrong. Please try again.'
}
