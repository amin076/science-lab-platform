import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import { AuthProvider } from '@/context/AuthContext';
import AuthGuard from '@/components/auth/AuthGuard';
import { Button } from '@mui/material';
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const Labs = lazy(() => import('@/pages/Labs'));
const CreateLab = lazy(() => import('@/pages/CreateLab'));
const LabDetail = lazy(() => import('@/pages/LabDetail'));
const Login = lazy(() => import('@/pages/auth/Login'));
const Register = lazy(() => import('@/pages/auth/Register'));

export default function App() {
  return (
    <AuthProvider>
      <div style={{ padding: 16 }}>
  <Button>TEST MUI BUTTON</Button>
</div>
      <Suspense fallback={<div className="p-6">Loading...</div>}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<Navigate to="/labs" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="labs" element={<Labs />} />
            <Route path="labs/:id" element={<LabDetail />} />
            <Route
              path="labs/new"
              element={
                <AuthGuard>
                  <CreateLab />
                </AuthGuard>
              }
            />
          </Route>

          <Route path="auth">
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
          </Route>

          <Route path="*" element={<Navigate to="/labs" replace />} />
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}