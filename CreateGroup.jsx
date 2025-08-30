import { useState } from 'react';

function CreateGroup({ addGroup }) {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addGroup({ name, subject, description });
    setName('');
    setSubject('');
    setDescription('');
  };

  return (
    <div>
      <h2>Create Group</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Group Name" value={name} onChange={e => setName(e.target.value)} required />
        <input placeholder="Subject/Course Code" value={subject} onChange={e => setSubject(e.target.value)} required />
        <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} required />
        <button type="submit">Create</button>
      </form>
    </div>
  );
}
export default CreateGroup;