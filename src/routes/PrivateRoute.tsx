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
  let user: User | null;

  // get data from local storage
  try {
    user = JSON.parse(localStorage.getItem('user') || 'null') as User | null;
  } catch (e) {
    user = null; // if parsing failed => user == null
    return e;
  }

  // if user not null (login), direct by role and path
  if (user) {
    if (user.roles && user.roles.name === '') {
      // direct page by path default
      return <Navigate to="/" />;
    }
  }

  // if user null (not login), direct page (children)
  return children;
}

export default PrivateRoute;
