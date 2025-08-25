
import './App.css';

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login';
import AdminDashboard from './AdminDashboard';
import OperatorDashboard from './OperatorDashboard';
import CustomerDashboard from './CustomerDashboard';
import Profile from './Profile';

import { UserProvider, useUser } from './UserContext';
import { ThemeProvider, useTheme } from './ThemeContext';

function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      style={{
        position: 'fixed',
        top: 16,
        right: 16,
        zIndex: 100,
        background: theme === 'dark' ? '#222' : '#fff',
        color: theme === 'dark' ? '#fff' : '#222',
        border: '1px solid #ccc',
        borderRadius: 20,
        padding: '8px 18px',
        fontWeight: 'bold',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        cursor: 'pointer',
      }}
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
    </button>
  );
}

function AppRoutes() {
  const { user, login, logout } = useUser();
  return (
    <>
      <ThemeSwitcher />
      <Routes>
        <Route path="/login" element={<Login onLogin={login} />} />
        <Route path="/" element={<Login onLogin={login} />} />
        <Route path="/admin" element={user.role === 'admin' && user.isLoggedIn ? <AdminDashboard logout={logout} /> : <Navigate to="/login" replace />} />
        <Route path="/operator" element={user.role === 'operator' && user.isLoggedIn ? <OperatorDashboard logout={logout} /> : <Navigate to="/login" replace />} />
        <Route path="/customer" element={user.role === 'customer' && user.isLoggedIn ? <CustomerDashboard logout={logout} /> : <Navigate to="/login" replace />} />
        <Route path="/profile" element={user.isLoggedIn ? <Profile /> : <Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <Router>
          <div className="App">
            <AppRoutes />
          </div>
        </Router>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;
