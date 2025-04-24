import RootLayout from '../components/molecules/layouts/RootLayout';
import { Routes, Route } from 'react-router-dom';
import DashboardPage from '../pages/dashboard/dashboard';
import LoginPage from '../pages/login/login';
import UserPage from '../pages/user/user';
import ActivityLogPage from '../pages/log/log';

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
        <Route path="/user" element={<UserPage />} />
        <Route path="/activity-log" element={<ActivityLogPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
