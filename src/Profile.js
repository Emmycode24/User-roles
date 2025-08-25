import React, { useState } from 'react';
import { useUser } from './UserContext';

export default function Profile() {
  const { user, updateProfile } = useUser();
  const [name, setName] = useState(user.name);
  const [avatar, setAvatar] = useState(user.avatar);
  const [editing, setEditing] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(name, avatar);
    setEditing(false);
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', background: '#fff', borderRadius: 16, boxShadow: '0 2px 16px #eee', padding: 32 }}>
      <h2 style={{ marginBottom: 24 }}>Profile</h2>
      <img src={avatar} alt="avatar" className="profile-avatar" style={{ marginBottom: 16 }} />
      {editing ? (
        <form onSubmit={handleSave}>
          <div style={{ marginBottom: 12 }}>
            <label>Name: <input value={name} onChange={e => setName(e.target.value)} required /></label>
          </div>
          <div style={{ marginBottom: 12 }}>
            <label>Avatar URL: <input value={avatar} onChange={e => setAvatar(e.target.value)} required /></label>
          </div>
          <button type="submit" style={{ marginRight: 8 }}>Save</button>
          <button type="button" onClick={() => setEditing(false)}>Cancel</button>
        </form>
      ) : (
        <>
          <div style={{ marginBottom: 12 }}><b>Name:</b> {user.name}</div>
          <div style={{ marginBottom: 12 }}><b>Role:</b> {user.role}</div>
          <button onClick={() => setEditing(true)}>Edit Profile</button>
        </>
      )}
    </div>
  );
}
