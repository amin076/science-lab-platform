import { useState } from 'react';
import { addLab } from '@/firestore/labs';
import InputField from '@/components/shared/InputField';
import SubmitButton from '@/components/shared/SubmitButton';
import DescriptionField from '@/components/shared/DescriptionField';
import UploadField from '@/components/shared/UploadField';
import { uploadFileToStorage } from '@/utils/storage';

export default function LabForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [fileUrl, setFileUrl] = useState(null);

  const handleUpload = async (file) => {
    const url = await uploadFileToStorage(file, `labs/${Date.now()}_${file.name}`);
    setFileUrl(url);
    return url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    await addLab({ title, description, fileUrl });
    setTitle('');
    setDescription('');
    setFileUrl(null);
  };

  return (
    <form onSubmit={handleSubmit}>
      <InputField
        value={title}
        onChange={setTitle}
        placeholder="Lab Title"
      />
      <DescriptionField
        value={description}
        onChange={setDescription}
        placeholder="Lab Description"
      />
      <UploadField
        accept="image/*,video/*,audio/*"
        onUpload={handleUpload}
      />
      <SubmitButton label="Add Lab" />
    </form>
  );
}