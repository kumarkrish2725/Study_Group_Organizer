import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CreateGroup from './pages/CreateGroup';
import GroupDetails from './pages/GroupDetails';
import Navbar from './components/Navbar';
import Register from './pages/Register';
import Login from './pages/Login';
import Profile from './pages/Profile';
import './App.css';
import Dashboard from './pages/Dashboard';
import DiscoverGroups from './pages/DiscoverGroups';

function App() {
  // User state (for authentication)
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  // Groups state
  const [groups, setGroups] = useState([
    { id: 1, name: 'React Enthusiasts', subject: 'REACT101', description: 'A group for React lovers.' },
    { id: 2, name: 'Node.js Developers', subject: 'NODE201', description: 'Discuss Node.js here.' },
  ]);

  // Add group with all fields
  const addGroup = ({ name, subject, description }) => {
    const newGroup = {
      id: groups.length + 1,
      name,
      subject,
      description,
      members: [],
      messages: [],
    };
    setGroups([...groups, newGroup]);
  };

  return (
    <Router>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route path="/" element={<Home groups={groups} />} />
        <Route path="/create" element={<CreateGroup addGroup={addGroup} />} />
        <Route path="/group/:id" element={<GroupDetails groups={groups} />} />
        <Route path="/register" element={<Register setUser={setUser} />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/profile" element={<Profile user={user} setUser={setUser} />} />
      </Routes>
    </Router>
  );
}

export default App;