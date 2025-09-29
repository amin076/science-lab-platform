import { useEffect, useState } from 'react';
import { addLab, getLabs, updateLab, deleteLab } from '@/firestore/labs';

export default function useLabs() {
  const [labs, setLabs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLabs() {
      try {
        const data = await getLabs();
        setLabs(data);
      } catch (error) {
        console.error('Failed to fetch labs:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchLabs();
  }, []);

  const handleAddLab = async (labData) => {
    try {
      const id = await addLab(labData);
      setLabs(prev => [...prev, { id, ...labData }]);
    } catch (error) {
      console.error('Failed to add lab:', error);
    }
  };

  const handleUpdateLab = async (id, updatedData) => {
    try {
      await updateLab(id, updatedData);
      setLabs(prev =>
        prev.map(lab => (lab.id === id ? { ...lab, ...updatedData } : lab))
      );
    } catch (error) {
      console.error('Failed to update lab:', error);
    }
  };

  const handleDeleteLab = async (id) => {
    try {
      await deleteLab(id);
      setLabs(prev => prev.filter(lab => lab.id !== id));
    } catch (error) {
      console.error('Failed to delete lab:', error);
    }
  };

  return {
    labs,
    loading,
    addLab: handleAddLab,
    updateLab: handleUpdateLab,
    deleteLab: handleDeleteLab,
  };
}