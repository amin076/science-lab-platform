import { app } from './firebase/config';

function FirebaseTest() {
  console.log('Firebase App Name:', app.name); // Should log: [DEFAULT]

  return (
    <div>
      <h2>Firebase is connected ✅</h2>
    </div>
  );
}

export default FirebaseTest;