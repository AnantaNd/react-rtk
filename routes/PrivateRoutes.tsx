import React from 'react';
import { Navigate } from 'react-router-dom';

interface User {
  roles?: {
    name: string;
  };
}

interface PrivateRouteProps {
  children: React.ReactNode;
}

function PrivateRoute({ children }: PrivateRouteProps) {
  let user: User | null = null;

  // Ambil data user dari localStorage
  try {
    const storedUser = localStorage.getItem('user');
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    user = null;
  }

  // Jika tidak login, arahkan ke halaman login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Jika login, render children
  return <>{children}</>;
}

export default PrivateRoute;
