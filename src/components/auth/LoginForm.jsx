import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/firebase/config';
import InputField from '@/components/shared/InputField';
import SubmitButton from '@/components/shared/SubmitButton';
import { useNavigate } from 'react-router-dom';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    if (!email || !password) return setError('Missing email or password');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/labs');
    } catch (err) {
      console.error('Login error:', err.code, err.message);
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin} className="bg-white p-6 rounded shadow-sm space-y-4">
      <h2 className="text-xl font-semibold">Login</h2>
      {error && <div className="text-sm text-red-600">{error}</div>}
      <InputField value={email} onChange={setEmail} placeholder="Email" type="email" />
      <InputField value={password} onChange={setPassword} placeholder="Password" type="password" />
      <SubmitButton label={loading ? 'Logging in...' : 'Login'} disabled={loading} />
    </form>
  );
}