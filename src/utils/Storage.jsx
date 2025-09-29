import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export async function uploadFileToStorage(file, path) {
  const storage = getStorage();
  const fileRef = ref(storage, path);
  await uploadBytes(fileRef, file);
  return await getDownloadURL(fileRef);
}