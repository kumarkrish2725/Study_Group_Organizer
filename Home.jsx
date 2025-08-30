import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';

function Home() {
  const [groups, setGroups] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    // Fetch groups from backend
    axios.get('http://localhost:5000/api/groups')
      .then(res => setGroups(res.data))
      .catch(err => console.error('Failed to load groups:', err));
  }, []);

  const filteredGroups = groups.filter(g =>
    g.name.toLowerCase().includes(search.toLowerCase()) ||
    g.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Groups</h2>
      <input
        type="text"
        placeholder="Search by name or course code..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{
          marginBottom: '1rem',
          padding: '0.5rem',
          width: '100%',
          borderRadius: '4px',
          border: '1px solid #ccc'
        }}
      />
      {filteredGroups.length > 0 ? (
        <ul>
          {filteredGroups.map(group => (
            <li key={group._id} style={{ marginBottom: '1rem' }}>
              <Link to={`/group/${group._id}`} style={{ fontWeight: 'bold', color: '#1976d2' }}>
                {group.name}
              </Link>
              <div style={{ fontSize: '0.9rem', color: '#555' }}>
                {group.subject} – {group.description}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p>No groups found matching your search.</p>
      )}
    </div>
  );
}

export default Home;