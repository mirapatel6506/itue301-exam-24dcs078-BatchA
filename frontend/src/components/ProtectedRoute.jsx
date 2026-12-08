
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, role }) {
  const auth = useAuth();

  // Check if user is logged in
  if (!auth || !auth.token) {
    return <Navigate to="/" replace />;
  }

  // Check user role (customer or agent)
  if (role && auth.role !== role) {
    return <Navigate to="/my-parcels" replace />;
  }

  // Allow access
  return children;
}
