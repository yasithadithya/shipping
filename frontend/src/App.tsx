import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import AppShell from '@/components/AppShell';
import LoginPage from '@/components/LoginPage';

import DashboardPage from '@/pages/Dashboard';
import UsersPage from '@/pages/Users';
import ModulesPage from '@/pages/Modules';
import RolesPage from '@/pages/Roles';
import GenericModulePage from '@/pages/GenericModulePage';

function AdminGate({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const roleName = typeof user?.role === 'object' && user.role ? user.role.roleName : String(user?.role || '');
  if (roleName.toLowerCase() !== 'admin') {
    return (
      <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--muted)' }}>
        <h2 style={{ marginBottom: '1rem', color: 'var(--text)' }}>Access Denied</h2>
        <p>You do not have permission to view this page.</p>
      </div>
    );
  }
  return <>{children}</>;
}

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
            <Route path="/users" element={<UsersPage />} />
            <Route path="/modules" element={<AdminGate><ModulesPage /></AdminGate>} />
            <Route path="/roles" element={<AdminGate><RolesPage /></AdminGate>} />
            {/* Catch-all dynamic route for DB modules */}
            <Route path="/:module" element={<GenericModulePage />} />
            <Route path="/:module/:submodule" element={<GenericModulePage />} />
          </Routes>
        </AuthGate>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
