import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './ProtectedRoute.css';  

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div className="protected-route-loading">Loading</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && user.role !== 'admin') {
    return (
      <>
        <Navigate to="/" replace />
        <div className="admin-access-denied">
          Admin access required
        </div>
      </>
    );
  }

  return children;
};

export default ProtectedRoute;