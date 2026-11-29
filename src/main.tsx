import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { BrowserRouter } from 'react-router-dom'

import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

import {
  ThemeProvider,
  createTheme,
  CssBaseline,
} from '@mui/material'

import { AuthProvider } from './auth/AuthProvider'

import App from './App'
import './index.css'

const theme = createTheme({
  palette: {
    primary: {
      main: '#2563EB',
    },
    background: {
      default: '#F8FAFC',
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: 'Inter, Arial, sans-serif',
    button: {
      textTransform: 'none',
    },
  },
})

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: true,
    },
    mutations: {
      retry: false,
    },
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>

    <ThemeProvider theme={theme}>

      <CssBaseline />

      <QueryClientProvider client={queryClient}>

        <BrowserRouter>

          <AuthProvider>
            <App />
          </AuthProvider>

        </BrowserRouter>

      </QueryClientProvider>

    </ThemeProvider>

  </StrictMode>,
)
