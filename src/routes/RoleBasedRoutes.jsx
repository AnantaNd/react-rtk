import { Navigate } from 'react-router-dom';

function RoleBasedRoute({ children, role }) {
  // get data from local storage and validate user
  let user;
  try {
    user = JSON.parse(localStorage.getItem('user'));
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
