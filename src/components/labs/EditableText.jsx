import InputField from '../shared/InputField';
import SaveCancelGroup from '../shared/SaveCancelGroup';

export default function EditableText({ isEditing, value, onChange, onSave, onCancel }) {
  return isEditing ? (
    <>
      <InputField value={value} onChange={onChange} placeholder="Edit lab title" />
      <SaveCancelGroup onSave={onSave} onCancel={onCancel} />
    </>
  ) : (
    <span>{value}</span>
  );
}