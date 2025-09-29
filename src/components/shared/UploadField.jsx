import { useState } from 'react';

export default function UploadField({ accept = 'image/*', onUpload }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleChange = async (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    setFile(selected);
    setUploading(true);

    try {
      const url = await onUpload(selected);
      console.log('Uploaded to:', url);
    } catch (err) {
      console.error('Upload failed:', err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <input type="file" accept={accept} onChange={handleChange} />
      {file && <p>{file.name}</p>}
      {uploading && <p>Uploading...</p>}
    </div>
  );
}