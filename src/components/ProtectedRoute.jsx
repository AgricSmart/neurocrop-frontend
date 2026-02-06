import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // Retrieve the token from localStorage
  const token = localStorage.getItem('token');

  // Redirect to login if no token exists
  return token ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;
