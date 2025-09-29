export default function DescriptionField({ value, onChange, placeholder = "Description" }) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={4}
      style={{ width: '100%', resize: 'vertical' }}
    />
  );
}