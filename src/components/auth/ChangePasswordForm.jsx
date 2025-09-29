import { useState } from 'react';
import { updatePassword } from 'firebase/auth';
import { auth } from '../../firebase/config';
import InputField from '../shared/InputField';
import SubmitButton from '../shared/SubmitButton';

export default function ChangePasswordForm() {
  const [newPassword, setNewPassword] = useState('');

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!newPassword.trim()) return;

    try {
      await updatePassword(auth.currentUser, newPassword);
      setNewPassword('');
      alert('Password updated successfully');
    } catch (error) {
      console.error('Password update error:', error.code, error.message);
    }
  };

  return (
    <form onSubmit={handleChangePassword}>
      <h2>Change Password</h2>
      <InputField value={newPassword} onChange={setNewPassword} placeholder="New password" />
      <SubmitButton label="Update Password" />
    </form>
  );
}