import { Link } from 'react-router-dom';
import { useState } from 'react';

function DiscoverGroups({ groups }) {
  const [search, setSearch] = useState('');
  const filtered = groups.filter(g =>
    g.subject.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div>
      <h2>Discover Groups</h2>
      <input
        type="text"
        placeholder="Search by course code..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ marginBottom: '1rem', padding: '0.5rem', width: '100%' }}
      />
      <ul>
        {filtered.map(group => (
          <li key={group.id}>
            <Link to={`/group/${group.id}`}>{group.name} ({group.subject})</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default DiscoverGroups;