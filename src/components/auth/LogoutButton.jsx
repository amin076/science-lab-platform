import { signOut } from 'firebase/auth';
import { auth } from '../../firebase/config';

export default function LogoutButton() {
  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout error:', error.code, error.message);
    }
  };

  return <button onClick={handleLogout}>Logout</button>;
}