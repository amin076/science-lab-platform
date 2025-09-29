import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getLabById } from '@/firestore/labs'; // uncomment/implement in firestore/labs.js

export default function LabDetail() {
  const { id } = useParams();
  const [lab, setLab] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    // Replace with your real data call
    getLabById(id)
      .then((d) => {
        if (!mounted) return;
        setLab(d || null);
      })
      .catch((err) => {
        console.error('getLabById', err);
        if (mounted) setError('Failed to load lab');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-600">{error}</div>;
  if (!lab) return <div className="p-4">Lab not found</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">{lab.title}</h1>
        <Link to={`/labs/${id}/edit`} className="text-sm text-primary-600">Edit</Link>
      </div>

      <div className="bg-white p-6 rounded shadow-sm">
        <p className="text-gray-700 mb-4">{lab.description}</p>
        {/* render more fields as needed */}
      </div>
    </div>
  );
}