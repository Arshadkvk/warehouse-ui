import { Navigate, Route, Routes } from 'react-router-dom'

import ProtectedRoute from './auth/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import WarehousePage from './pages/WarehousePage'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/warehouse" element={<WarehousePage />} />
      </Route>

      <Route path="/" element={<Navigate to="/warehouse" replace />} />
      <Route path="*" element={<Navigate to="/warehouse" replace />} />
    </Routes>
  )
}
