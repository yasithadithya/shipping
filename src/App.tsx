import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import AppShell from '@/components/AppShell';
import LoginPage from '@/components/LoginPage';

import DashboardPage from '@/pages/Dashboard';
import RequestsPage from '@/pages/Requests';
import SurveysPage from '@/pages/Surveys';
import CertificatesPage from '@/pages/Certificates';
import UsersPage from '@/pages/Users';

function AuthGate({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();

  if (!user) {
    return <LoginPage />;
  }

  return <AppShell>{children}</AppShell>;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AuthGate>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/requests" element={<RequestsPage />} />
            <Route path="/surveys" element={<SurveysPage />} />
            <Route path="/certificates" element={<CertificatesPage />} />
            <Route path="/users" element={<UsersPage />} />
          </Routes>
        </AuthGate>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
