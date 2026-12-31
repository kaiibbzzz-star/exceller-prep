import { useEffect, useState } from 'react';
import { fetchProfile } from './api.js';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    let active = true;
    fetchProfile().then((data) => {
      if (active) {
        setUser(data);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main>
      <h1>Account</h1>
      {user ? (
        <>
          <p>{user.name}</p>
          <p>Plan: {user.plan}</p>
        </>
      ) : (
        <p>Loading profile...</p>
      )}
    </main>
  );
}
