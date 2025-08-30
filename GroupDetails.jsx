import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';

function GroupDetails({ user, setUser }) {
  const { id } = useParams();
  const [group, setGroup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState('');

  const isMember = user?.joinedGroups?.includes(id);

  useEffect(() => {
    const fetchGroup = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/groups/${id}`);
        setGroup(res.data);
        setLoading(false);
      } catch (err) {
        setError('Group not found.');
        setLoading(false);
      }
    };

    const fetchMessages = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/messages/${id}`);
        setMessages(res.data);
      } catch (err) {
        console.error('Failed to load messages:', err);
      }
    };

    fetchGroup();
    fetchMessages();
  }, [id]);

  const handleJoin = async () => {
    try {
      await axios.post(`http://localhost:5000/api/groups/${id}/join`, {
        userId: user._id,
      });
      const updatedUser = {
        ...user,
        joinedGroups: [...(user.joinedGroups || []), id],
      };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (err) {
      console.error('Join failed:', err);
    }
  };

  const handleLeave = async () => {
    try {
      await axios.post(`http://localhost:5000/api/groups/${id}/leave`, {
        userId: user._id,
      });
      const updatedUser = {
        ...user,
        joinedGroups: user.joinedGroups.filter(gid => gid !== id),
      };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (err) {
      console.error('Leave failed:', err);
    }
  };

  const handlePost = async () => {
    if (!user || !message.trim()) return;
    try {
      const res = await axios.post('http://localhost:5000/api/messages', {
        groupId: id,
        userId: user._id,
        content: message,
      });
      setMessages([...messages, res.data]);
      setMessage('');
    } catch (err) {
      console.error('Message post failed:', err);
    }
  };

  if (loading) return <div>Loading group...</div>;
  if (error || !group) return <div>{error}</div>;

  return (
    <div>
      <h2>{group.name}</h2>
      <p><strong>Subject:</strong> {group.subject}</p>
      <p><strong>Description:</strong> {group.description}</p>
      {user && (
        isMember ? (
          <button onClick={handleLeave}>Leave Group</button>
        ) : (
          <button onClick={handleJoin}>Join Group</button>
        )
      )}
      <h3>Members</h3>
      <ul>
        {group.members.map((member, idx) => (
          <li key={idx}>{member.username || 'Member'}</li>
        ))}
      </ul>
      <h3>Message Board</h3>
      {isMember ? (
        <>
          <ul>
            {messages.map((msg, idx) => (
              <li key={idx}><strong>{msg.user.username}:</strong> {msg.content}</li>
            ))}
          </ul>
          <input
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="Type a message..."
          />
          <button onClick={handlePost}>Post</button>
        </>
      ) : (
        <p>Join the group to post messages.</p>
      )}
    </div>
  );
}

export default GroupDetails;
