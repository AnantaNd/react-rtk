import { JSX } from 'react';
import { Navigate } from 'react-router-dom';

interface User {
  roles: {
    name: string;
  };
}

interface RoleBasedRouteProps {
  children: JSX.Element;
  role: string;
}

function RoleBasedRoute({ children, role }: RoleBasedRouteProps) {
  // get data from local storage and validate user
  let user: User | null;
  try {
    user = JSON.parse(localStorage.getItem('user') || 'null') as User | null;
  } catch (e) {
    user = null;
    return e;
  }

  // if user null (not login), direct login page
  if (!user) {
    return <Navigate to="/login" />;
  }

  // validate role
  if (!user.roles || user.roles.name !== role) {
    return <Navigate to="/" />;
  }

  // if condition == true, render page by path (children)
  return children;
}

export default RoleBasedRoute;
