import { Routes, Route } from 'react-router-dom'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { LandingPage } from './pages/LandingPage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { OrganizationSetupPage } from './pages/OrganizationSetupPage'
import { CustomerDashboardPage } from './pages/CustomerDashboardPage'
import { VendorDashboardPage } from './pages/VendorDashboardPage'
import { OrganizationDashboardPage } from './pages/OrganizationDashboardPage'
import { ComingSoonPage } from './pages/ComingSoonPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/organization/setup" element={<OrganizationSetupPage />} />
      <Route
        path="/dashboard/*"
        element={
          <ProtectedRoute allowedRoles={['customer']}>
            <CustomerDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/vendor/dashboard/*"
        element={
          <ProtectedRoute allowedRoles={['vendor']}>
            <VendorDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/organization/dashboard/*"
        element={
          <ProtectedRoute allowedRoles={['org_admin']}>
            <OrganizationDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/request-demo"
        element={
          <ComingSoonPage
            title="Sector Demo Request — Coming Next"
            description="Interactive onboarding and demo scheduling for Education, Healthcare, Corporate, Retail, and Industrial teams will be added in the next milestone."
          />
        }
      />
      <Route
        path="*"
        element={
          <ComingSoonPage
            title="Page Not Found"
            description="The route you visited does not exist yet. Return to the FoodSync landing page."
          />
        }
      />
    </Routes>
  )
}
