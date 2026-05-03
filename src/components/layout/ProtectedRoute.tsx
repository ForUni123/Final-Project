import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export const ProtectedRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-zinc-50 text-sm font-medium text-zinc-600">
        Loading secure workspace...
      </div>
    );
  }

  return user ? <Outlet /> : <Navigate to="/login" replace />;
};
