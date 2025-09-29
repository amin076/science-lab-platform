export default function LabItem({ lab }) {
  const { title, description, fileUrl } = lab;

  const renderMedia = () => {
    if (!fileUrl) return null;

    const extension = fileUrl.split('.').pop().toLowerCase();
    const isImage = ['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(extension);
    const isVideo = ['mp4', 'webm', 'mov'].includes(extension);
    const isAudio = ['mp3', 'wav', 'ogg'].includes(extension);

    if (isImage) {
      return <img src={fileUrl} alt="Lab media" style={{ maxWidth: '100%', marginTop: '8px' }} />;
    }

    if (isVideo) {
      return (
        <video controls style={{ maxWidth: '100%', marginTop: '8px' }}>
          <source src={fileUrl} type={`video/${extension}`} />
          Your browser does not support the video tag.
        </video>
      );
    }

    if (isAudio) {
      return (
        <audio controls style={{ marginTop: '8px' }}>
          <source src={fileUrl} type={`audio/${extension}`} />
          Your browser does not support the audio tag.
        </audio>
      );
    }

    return (
      <a href={fileUrl} target="_blank" rel="noopener noreferrer" style={{ marginTop: '8px', display: 'block' }}>
        View Attached File
      </a>
    );
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '12px', borderRadius: '6px', marginBottom: '12px' }}>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {renderMedia()}
    </div>
  );
}