import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Home } from './pages/Home';
import { ServicesPage } from './pages/Services';
import { Login, Register } from './pages/Auth';
import { DashboardLayout } from './components/DashboardLayout';
import { DashboardHome } from './pages/user/DashboardHome';
import { NewOrder } from './pages/user/NewOrder';
import { AddFunds } from './pages/user/AddFunds';
import { AdminDashboard } from './pages/admin/AdminDashboard';

// Protected Route Wrapper
const ProtectedRoute = ({ children, requiredRole }: { children: React.ReactNode, requiredRole?: string }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) return <div className="min-h-screen bg-dark-bg flex items-center justify-center text-white">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (requiredRole && user.role !== requiredRole) return <Navigate to="/dashboard" replace />;

  return <>{children}</>;
};

const App = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Placeholder Routes */}
          <Route path="/about" element={<Home />} /> 
          <Route path="/contact" element={<Home />} />
          <Route path="/faq" element={<Home />} />

          {/* User Dashboard */}
          <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout><DashboardHome /></DashboardLayout></ProtectedRoute>} />
          <Route path="/dashboard/new-order" element={<ProtectedRoute><DashboardLayout><NewOrder /></DashboardLayout></ProtectedRoute>} />
          <Route path="/dashboard/orders" element={<ProtectedRoute><DashboardLayout><div className="text-white">Order history moved to overview or implement full page</div></DashboardLayout></ProtectedRoute>} />
          <Route path="/dashboard/add-funds" element={<ProtectedRoute><DashboardLayout><AddFunds /></DashboardLayout></ProtectedRoute>} />

          {/* Admin Panel */}
          <Route path="/admin/*" element={
            <ProtectedRoute requiredRole="ADMIN">
              <DashboardLayout>
                <AdminDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          } />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;
