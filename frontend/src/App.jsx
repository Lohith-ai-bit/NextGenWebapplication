import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout      from './pages/Layout';
import Login       from './pages/Login';
import Dashboard   from './pages/Dashboard';
import Incidents   from './pages/Incidents';
import Resources   from './pages/Resources';
import Security    from './pages/Security';
import Performance from './pages/Performance';
import Users       from './pages/Users';

function Protected({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" replace />;
}
function Public({ children }) {
  const { token } = useAuth();
  return !token ? children : <Navigate to="/dashboard" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Public><Login /></Public>} />
        <Route path="/" element={<Protected><Layout /></Protected>}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard"   element={<Dashboard />} />
          <Route path="incidents"   element={<Incidents />} />
          <Route path="resources"   element={<Resources />} />
          <Route path="security"    element={<Security />} />
          <Route path="performance" element={<Performance />} />
          <Route path="users"       element={<Users />} />
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AuthProvider>
  );
}
