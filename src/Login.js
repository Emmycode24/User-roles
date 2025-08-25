
import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
function Login({ onLogin }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [redirect, setRedirect] = useState(false);
  const [role, setRole] = useState(null);

  const passwords = {
    admin: 'admin123',
    operator: 'operator123',
    customer: 'customer123',
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let foundRole = null;
    for (const [key, value] of Object.entries(passwords)) {
      if (password === value) {
        foundRole = key;
        break;
      }
    }
    if (!foundRole) {
      setError('Incorrect password.');
      return;
    }
    setError('');
    setRole(foundRole);
    onLogin(foundRole);
    setRedirect(true);
  };

  if (redirect && role) {
    return <Navigate to={`/${role}`} replace />;
  }
  return (
    <div style={{ marginTop: 50 }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 10 }}>
          <label>
            Password:
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={{ marginLeft: 10 }}
              required
            />
          </label>
        </div>
        {error && <div style={{ color: 'red', marginBottom: 10 }}>{error}</div>}
          <button
            type="submit"
            style={{
              background: 'linear-gradient(90deg, #6366f1 0%, #a21caf 100%)',
              color: 'white',
              padding: '10px 32px',
              border: 'none',
              borderRadius: '999px',
              fontWeight: 'bold',
              fontSize: '1rem',
              boxShadow: '0 4px 16px 0 rgba(99,102,241,0.15)',
              cursor: 'pointer',
              transition: 'background 0.3s, transform 0.2s',
              marginTop: '10px',
            }}
            onMouseOver={e => e.currentTarget.style.background = 'linear-gradient(90deg, #a21caf 0%, #6366f1 100%)'}
            onMouseOut={e => e.currentTarget.style.background = 'linear-gradient(90deg, #6366f1 0%, #a21caf 100%)'}
          >
            Login
          </button>
      </form>
    </div>
  );
}

export default Login;
