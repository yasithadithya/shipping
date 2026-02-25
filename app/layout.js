'use client';

import './globals.css';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import AppShell from '@/components/AppShell';
import LoginPage from '@/components/LoginPage';

function AuthGate({ children }) {
  const { user } = useAuth();

  if (!user) {
    return <LoginPage />;
  }

  return <AppShell>{children}</AppShell>;
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>UQMS — Small Craft Code Certification System</title>
        <meta name="description" content="Inspect, survey, and certify small craft with an iOS-native experience." />
      </head>
      <body>
        <AuthProvider>
          <AuthGate>{children}</AuthGate>
        </AuthProvider>
      </body>
    </html>
  );
}
