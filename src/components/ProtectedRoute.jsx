import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();

  // If there is no user, redirect to the sign-in page
  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  // If authenticated, render the requested page
  return (
    <div className="bg-[#020617] min-h-screen">
      {children}
    </div>
  );
}
