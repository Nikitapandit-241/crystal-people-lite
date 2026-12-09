
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { useEffect } from 'react';

import Login from './pages/Login';
import ManagerDashboard from './pages/ManagerDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';

import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/DashboardLayout';

import { AuthProvider } from './context/AuthContext';
import { testSupabaseConnection } from './services/supabase';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Login />,
  },
  {
    path: '/manager',
    element: (
      <ProtectedRoute allowedRole="manager">
        <DashboardLayout>
          <ManagerDashboard />
        </DashboardLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: '/employee',
    element: (
      <ProtectedRoute allowedRole="employee">
        <DashboardLayout>
          <EmployeeDashboard />
        </DashboardLayout>
      </ProtectedRoute>
    ),
  },
]);

function App() {
  useEffect(() => {
    testSupabaseConnection();
  }, []);

  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;
