import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, requiredProfile }) => {
  const { userProfile, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (requiredProfile && userProfile !== requiredProfile) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
