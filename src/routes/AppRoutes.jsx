import { Route, Routes } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout.jsx'
import AboutPage from '../pages/AboutPage.jsx'
import CandidatesPage from '../pages/CandidatesPage.jsx'
import ContactPage from '../pages/ContactPage.jsx'
import CreateJobPage from '../pages/CreateJobPage.jsx'
import DashboardPage from '../pages/DashboardPage.jsx'
import EditJobPage from '../pages/EditJobPage.jsx'
import JobDetailsPage from '../pages/JobDetailsPage.jsx'
import AuthPage from '../pages/AuthPage.jsx'
import FeaturesPage from '../pages/FeaturesPage.jsx'
import LandingPage from '../pages/LandingPage.jsx'
import JobsPage from '../pages/JobsPage.jsx'
import InterviewsPage from '../pages/InterviewsPage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'
import ProfilePage from '../pages/ProfilePage.jsx'
import ReportsPage from '../pages/ReportsPage.jsx'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/features" element={<FeaturesPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      <Route path="/dashboard" element={<AppLayout><DashboardPage /></AppLayout>} />
      <Route path="/jobs/new" element={<AppLayout><CreateJobPage /></AppLayout>} />
      <Route path="/jobs" element={<AppLayout><JobsPage /></AppLayout>} />
      <Route path="/jobs/:jobId" element={<AppLayout><JobDetailsPage /></AppLayout>} />
      <Route path="/jobs/:jobId/edit" element={<AppLayout><EditJobPage /></AppLayout>} />
      <Route path="/candidates" element={<AppLayout><CandidatesPage /></AppLayout>} />
      <Route path="/reports" element={<AppLayout><ReportsPage /></AppLayout>} />
      <Route path="/interviews" element={<AppLayout><InterviewsPage /></AppLayout>} />
      <Route path="/profile" element={<AppLayout><ProfilePage /></AppLayout>} />
      <Route path="*" element={<AppLayout><NotFoundPage /></AppLayout>} />
    </Routes>
  )
}

export default AppRoutes
