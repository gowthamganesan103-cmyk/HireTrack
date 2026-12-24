import { Navigate, Route, Routes } from 'react-router-dom'
import DashboardPage from '../pages/DashboardPage.jsx'
import ModulePage from '../pages/ModulePage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/jobs" element={<ModulePage title="Job listings" />} />
      <Route path="/candidates" element={<ModulePage title="Candidates" />} />
      <Route path="/reports" element={<ModulePage title="Reports" />} />
      <Route path="/interviews" element={<ModulePage title="Interviews" />} />
      <Route path="/dashboard" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default AppRoutes
