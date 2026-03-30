import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import DashboardLayout from './components/DashboardLayout'
import PublicLayout from './components/PublicLayout'
import AuthPage from './pages/AuthPage'
import UnauthorizedPage from './pages/UnauthorizedPage'
import DashboardPage from './pages/client/DashboardPage'
import CampaignBuilderPage from './pages/client/CampaignBuilderPage'
import CampaignManagementPage from './pages/client/CampaignManagementPage'
import AnalyticsPage from './pages/client/AnalyticsPage'
import FinancePage from './pages/client/FinancePage'
import PaymentPage from './pages/client/PaymentPage'
import ProfilePage from './pages/client/ProfilePage'
import ServiceMarketplacePage from './pages/client/ServiceMarketplacePage'
import TrainingMarketplacePage from './pages/client/TrainingMarketplacePage'
import LandingPage from './pages/LandingPage'
import ServicesPage from './pages/ServicesPage'
import SuccessStoriesPage from './pages/SuccessStoriesPage'
import WhyUsPage from './pages/WhyUsPage'
import ProtectedRoute from './routes/ProtectedRoute'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="auth" element={<AuthPage />} />
          <Route path="login" element={<Navigate to="/auth" replace />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="success-stories" element={<SuccessStoriesPage />} />
          <Route path="why-us" element={<WhyUsPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="dashboard" element={<Navigate to="/client/dashboard" replace />} />
          <Route path="client" element={<DashboardLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="campaigns" element={<CampaignManagementPage />} />
            <Route path="campaigns/new" element={<CampaignBuilderPage />} />
            <Route path="training-marketplace" element={<TrainingMarketplacePage />} />
            <Route path="marketplace" element={<ServiceMarketplacePage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="finance" element={<FinancePage />} />
            <Route path="billing" element={<Navigate to="/client/finance" replace />} />
            <Route path="paiement" element={<PaymentPage />} />
            <Route path="payment" element={<Navigate to="/client/paiement" replace />} />
            <Route path="payement" element={<Navigate to="/client/paiement" replace />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="account-settings" element={<Navigate to="/client/profile" replace />} />
          </Route>
        </Route>

        <Route path="unauthorized" element={<UnauthorizedPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
