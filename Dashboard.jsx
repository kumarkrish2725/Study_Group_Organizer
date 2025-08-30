import { Link } from 'react-router-dom';

function Dashboard({ user, groups }) {
  if (!user) return <div>Please log in.</div>;
  const joined = groups.filter(g => user.joinedGroups?.includes(g.id));
  return (
    <div>
      <h2>Your Groups</h2>
      <ul>
        {joined.length === 0 && <li>You haven't joined any groups yet.</li>}
        {joined.map(group => (
          <li key={group.id}>
            <Link to={`/group/${group.id}`}>{group.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default Dashboard;