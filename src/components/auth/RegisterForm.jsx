import { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/firebase/config';
import InputField from '@/components/shared/InputField';
import SubmitButton from '@/components/shared/SubmitButton';
import { useNavigate } from 'react-router-dom';

export default function RegisterForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(null);
    if (!email || !password) return setError('Missing email or password');
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate('/labs');
    } catch (err) {
      console.error('Register error:', err.code, err.message);
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleRegister} className="bg-white p-6 rounded shadow-sm space-y-4">
      <h2 className="text-xl font-semibold">Register</h2>
      {error && <div className="text-sm text-red-600">{error}</div>}
      <InputField value={email} onChange={setEmail} placeholder="Email" type="email" />
      <InputField value={password} onChange={setPassword} placeholder="Password" type="password" />
      <SubmitButton label={loading ? 'Creating...' : 'Create account'} disabled={loading} />
    </form>
  );
}