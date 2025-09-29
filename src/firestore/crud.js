import { getFirestore, collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';

const db = getFirestore();

export const getCollection = async (collectionName) => {
  const ref = collection(db, collectionName);
  const snapshot = await getDocs(ref);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const addDocument = async (collectionName, data) => {
  const ref = collection(db, collectionName);
  await addDoc(ref, data);
};

export const updateDocument = async (collectionName, id, data) => {
  const ref = doc(db, collectionName, id);
  await updateDoc(ref, data);
};

export const deleteDocument = async (collectionName, id) => {
  const ref = doc(db, collectionName, id);
  await deleteDoc(ref);
};