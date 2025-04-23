import { JSX } from 'react';
import { Navigate } from 'react-router-dom';

interface User {
  roles?: {
    name: string;
  };
}

interface RoleBasedRouteProps {
  children: JSX.Element;
  role: string;
}

function RoleBasedRoute({ children, role }: RoleBasedRouteProps) {
  let user: User | null = null;

  try {
    const storedUser = localStorage.getItem('user');
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    user = null;
  }

  // Jika belum login, redirect ke halaman login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Jika tidak memiliki role yang sesuai, redirect ke halaman tidak diizinkan (atau beranda)
  if (!user.roles || user.roles.name !== role) {
    return <Navigate to="/unauthorized" replace />;
  }

  // Jika lolos semua pengecekan, render halaman anak
  return children;
}

export default RoleBasedRoute;
