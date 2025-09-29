import { useEffect, useState } from 'react';
import { getLabs } from '@/firestore/labs';
import LabItem from './LabItem';

export default function LabList() {
  const [labs, setLabs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLabs = async () => {
      const data = await getLabs();
      setLabs(data);
      setLoading(false);
    };

    fetchLabs();
  }, []);

  if (loading) return <p>Loading labs...</p>;
  if (labs.length === 0) return <p>No labs found.</p>;

  return (
    <div>
      {labs.map((lab) => (
        <LabItem key={lab.id} lab={lab} />
      ))}
    </div>
  );
}