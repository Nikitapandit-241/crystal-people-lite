
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ allowedRole, children }) {

  const { user } = useAuth();

  // User login nahi hai
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // User ka role allowed nahi hai
  if (user.role !== allowedRole) {
    return (
      <Navigate
        to={user.role === 'manager' ? '/manager' : '/employee'}
        replace
      />
    );
  }

  return children;
}

export default ProtectedRoute;
