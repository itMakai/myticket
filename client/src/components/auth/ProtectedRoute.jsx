import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuthStore from '../../store/authStore';

/**
 * ProtectedRoute enforces RBAC.
 * - If not authenticated → redirect to /login
 * - If authenticated but role not in allowedRoles → redirect to /unauthorized
 * - Otherwise → render children / outlet
 */
const ProtectedRoute = ({ allowedRoles = [], children }) => {
  const { isAuthenticated, user } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles.length > 0) {
    const userRole = user?.role?.toLowerCase();
    const allowed = allowedRoles.map(r => r.toLowerCase());
    if (!userRole || !allowed.includes(userRole)) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  // Support both wrapper (children) and layout (Outlet) usage
  return children ? <>{children}</> : <Outlet />;
};

export default ProtectedRoute;
