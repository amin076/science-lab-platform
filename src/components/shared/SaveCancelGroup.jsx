export default function SaveCancelGroup({ onSave, onCancel }) {
  return (
    <>
      <button onClick={onSave}>Save</button>
      <button onClick={onCancel}>Cancel</button>
    </>
  );
}