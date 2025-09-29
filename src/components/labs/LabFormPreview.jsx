import React from 'react';

export default function LabFormPreview({ onSubmit }) {
  return (
    <div className="space-y-4">
      <div className="mb-2">
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <div className="mt-1 text-gray-500">(preview) Enter lab title in the form</div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Description</label>
        <div className="mt-1 text-gray-500">(preview) Short description will appear here</div>
      </div>

      <div className="pt-4">
        <button
          type="button"
          onClick={() => onSubmit?.()}
          className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded"
        >
          Submit (preview)
        </button>
      </div>
    </div>
  );
}