// filepath: c:\Users\kumar\OneDrive\Desktop\se\src\pages\Profile.jsx
import { useState } from 'react';

function Profile({ user, setUser }) {
  const [major, setMajor] = useState(user?.major || '');
  const [editing, setEditing] = useState(false);

  const handleSave = () => {
    const updated = { ...user, major };
    setUser(updated);
    localStorage.setItem('user', JSON.stringify(updated));
    setEditing(false);
  };

  if (!user) return <div>Please log in.</div>;

  return (
    <div>
      <h2>Profile</h2>
      <p><strong>Username:</strong> {user.username}</p>
      <p>
        <strong>Major:</strong>{' '}
        {editing ? (
          <>
            <input value={major} onChange={e => setMajor(e.target.value)} />
            <button onClick={handleSave}>Save</button>
          </>
        ) : (
          <>
            {major}{' '}
            <button onClick={() => setEditing(true)}>Edit</button>
          </>
        )}
      </p>
      <p><strong>Enrolled Courses:</strong> {user.courses && user.courses.length > 0 ? user.courses.join(', ') : 'None'}</p>
    </div>
  );
}
export default Profile;