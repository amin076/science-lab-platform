import {
  getCollection,
  addDocument,
  updateDocument,
  deleteDocument
} from '@/firestore/crud';

const COLLECTION = 'labs';

export const getLabs = () => getCollection(COLLECTION);
export const addLab = (data) => addDocument(COLLECTION, data);
export const updateLab = (id, data) => updateDocument(COLLECTION, id, data);
export const deleteLab = (id) => deleteDocument(COLLECTION, id);
// Add to the end of src/firestore/labs.js
import { doc, getDoc } from 'firebase/firestore';
import { db } from './client'; // adjust path if your db export lives elsewhere

export const getLabById = async (id) => {
  if (!id) return null;
  try {
    const ref = doc(db, COLLECTION, id); // assumes COLLECTION is defined in this file
    const snap = await getDoc(ref);
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  } catch (err) {
    console.error('getLabById error', err);
    throw err;
  }
};