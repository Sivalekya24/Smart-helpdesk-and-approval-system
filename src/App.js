import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { ToastProvider } from './context/ToastContext';

// Pages
import Login    from './pages/Login';
import Dashboard from './pages/Dashboard';
import Tickets  from './pages/Tickets';
import Approvals from './pages/Approvals';
import Users    from './pages/Users';
import Reports  from './pages/Reports';

// Layout
import Sidebar  from './components/Sidebar';

/* ============================================
   INNER APP — rendered only when logged in
   ============================================ */
const AppShell = () => {
  const { user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [page, setPage]           = useState('dashboard');

  if (!user) return <Login />;

  // Route guard — admin-only pages
  const adminPages = ['users'];
  const effectivePage = adminPages.includes(page) && user.role !== 'admin' ? 'dashboard' : page;

  const renderPage = () => {
    switch (effectivePage) {
      case 'dashboard':  return <Dashboard onNavigate={setPage} />;
      case 'tickets':    return <Tickets />;
      case 'approvals':  return <Approvals />;
      case 'users':      return <Users />;
      case 'reports':    return <Reports />;
      default:           return <Dashboard onNavigate={setPage} />;
    }
  };

  return (
    <div className="layout-shell">
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(p => !p)}
        activePage={effectivePage}
        onNavigate={setPage}
      />
      <main className={`main-content ${collapsed ? 'collapsed' : ''}`}>
        {renderPage()}
      </main>
    </div>
  );
};

/* ============================================
   ROOT — wraps everything in providers
   ============================================ */
const App = () => (
  <AuthProvider>
    <DataProvider>
      <ToastProvider>
        <AppShell />
      </ToastProvider>
    </DataProvider>
  </AuthProvider>
);

export default App;