import { Routes, Route } from 'react-router-dom';
import RootLayout from '../components/molecules/layouts/RootLayout';
import DashboardPage from '../pages/dashboard/dashboard';
import LoginPage from '../pages/login/login';
import PrivateRoute from './PrivateRoute';
import RoleBasedRoute from './RoleBasedRoutes';
// import UnauthorizedPage from '../pages/unauthorized/UnauthorizedPage'; // Buat halaman ini kalau belum ada

function AppRoutes() {
  return (
    <Routes>
      {/* Public route: Login */}
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <RootLayout />
          </PrivateRoute>
        }
      >
        {/* Nested routes under layout */}
        <Route
          index
          element={
            <RoleBasedRoute role="super admin">
              <DashboardPage />
            </RoleBasedRoute>
          }
        />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
