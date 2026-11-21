import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../features/auth/useAuthStore';

interface ProtectedRouteProps {
  children: React.ReactElement;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    // Auth bo'lmagan foydalanuvchini /login sahifasiga yo'naltirish va kelgan manzilini eslab qolish
    return <Navigate to="/login" state={{ from: location.pathname + location.search }} replace />;
  }

  return children;
};
