import React from 'react';
import { useAuth } from '@/context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow-sm">
          <div className="text-sm text-gray-500">Welcome</div>
          <div className="mt-2 font-medium">{user ? user.email : 'Guest'}</div>
        </div>

        <div className="bg-white p-4 rounded shadow-sm">
          <div className="text-sm text-gray-500">Your Labs</div>
          <div className="mt-2">—</div>
        </div>

        <div className="bg-white p-4 rounded shadow-sm">
          <div className="text-sm text-gray-500">Analytics</div>
          <div className="mt-2">—</div>
        </div>
      </div>
    </div>
  );
}