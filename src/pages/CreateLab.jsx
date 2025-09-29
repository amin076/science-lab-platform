import React from 'react';
import LabFormPreview from '@/components/labs/LabFormPreview';
// If you want to protect inside page, you can use useAuth here.
// Route-level protection is preferred via AuthGuard.

export default function CreateLab() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Create Lab</h1>
      <div className="bg-white p-6 rounded shadow-sm">
        <LabFormPreview />
      </div>
    </div>
  );
}