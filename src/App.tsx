import { Navigate, Route, Routes } from 'react-router-dom'

import ProtectedRoute from './auth/ProtectedRoute'
import AppLayout from './components/AppLayout'
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'
import ShuttlePage from './pages/ShuttlePage'
import UsersPage from './pages/UsersPage'
import WarehousePage from './pages/WarehousePage'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/warehouse" element={<WarehousePage />} />
          <Route path="/shuttle" element={<ShuttlePage />} />
          <Route element={<ProtectedRoute allowedRoles={['ADMIN', 'AUDITOR']} />}>
            <Route path="/dashboard" element={<DashboardPage />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
            <Route path="/users" element={<UsersPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/warehouse" replace />} />
      <Route path="*" element={<Navigate to="/warehouse" replace />} />
    </Routes>
  )
}
