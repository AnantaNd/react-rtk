import { Navigate } from 'react-router-dom';

function PrivateRoute({ children }) {
  let user;

  // get data from local storage
  try {
    user = JSON.parse(localStorage.getItem('user'));
  } catch (e) {
    user = null; // if parsing failed => user == null
    return e;
  }

  // if user not null (login), direct by role and path
  if (user) {
    if (user.roles && user.roles.name === 'role1') {
      // direct page by path default
      return <Navigate to="/role1/home" />;
    }
  }

  // if user null (not login), direct page (children)
  return children;
}

export default PrivateRoute;
