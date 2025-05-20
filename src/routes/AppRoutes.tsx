import RootLayout from '@/components/molecules/Layouts/RootLayout';
import DashboardPage from '@/pages/dashboard/dashboardPage';
import { Routes, Route } from 'react-router-dom';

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
          //  </RoleBasedRoute>
        }
      >
        <Route path="/" element={<DashboardPage />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
