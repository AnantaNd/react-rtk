import LoginPage from '../pages/login/login';
import RootLayout from '../components/molecules/layouts/RootLayout';
import { Routes, Route } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';
import RoleBasedRoute from './RoleBasedRoutes';
import DashboardPage from '../pages/dashboard/dashboard';

function AppRoutes() {
  return (
    <Routes>
      {/* Route untuk halaman login */}
      {/* <Route
        path="/login"
        element={
          <PrivateRoute>
            <LoginPage />
          </PrivateRoute>
        }
      /> */}
      {/* Route untuk role1 */}
      <Route
        path="/"
        element={
          // <RoleBasedRoute role="">
          <RootLayout />
          // </RoleBasedRoute>
        }
      >
        <Route path="/" element={<DashboardPage />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
