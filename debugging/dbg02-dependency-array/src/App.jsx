import { useEffect, useState } from 'react';
import { fetchUser, teamMembers } from './users.js';

export default function App() {
  const [userId, setUserId] = useState(teamMembers[0].id);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    let active = true;
    fetchUser(userId).then((data) => {
      if (active) {
        setProfile(data);
      }
    });
    return () => {
      active = false;
    };
  }, []); // TODO: check this dependency list

  return (
    <main>
      <h1>Team directory</h1>
      <div role="group" aria-label="Team members">
        {teamMembers.map((member) => (
          <button
            key={member.id}
            type="button"
            aria-pressed={member.id === userId}
            onClick={() => setUserId(member.id)}
          >
            {member.name}
          </button>
        ))}
      </div>
      <section aria-label="Profile">
        {profile ? (
          <>
            <h2>{profile.name}</h2>
            <p>{profile.role}</p>
          </>
        ) : (
          <p>Loading profile...</p>
        )}
      </section>
      <footer>Team directory v1</footer>
    </main>
  );
}
