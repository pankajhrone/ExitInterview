import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

type PrivateRouteProps = {
  children: React.ReactNode;
};

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const location = useLocation();
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const params = new URLSearchParams(location.search);
  const isAnonymous = params.get('accesstype') === 'anonymous';

  // Allow access if:
  // 1. User is authenticated OR
  // 2. User has anonymous access OR
  // 3. User is accessing as a guest
  if (!isAuthenticated && !isAnonymous) {
    // Set guest access for direct dashboard access
    if (location.pathname === '/dashboard') {
      localStorage.setItem('isAuthenticated', 'false');
      return <>{children}</>;
    }
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default PrivateRoute;