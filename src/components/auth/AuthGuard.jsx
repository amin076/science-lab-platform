import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

export default function AuthGuard({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <div className="p-6">Loading auth...</div>;
  if (!user) return <Navigate to="/auth/login" replace />;

  return children;
}