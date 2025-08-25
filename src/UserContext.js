import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: 'Emmanuel',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    role: null,
    isLoggedIn: false,
  });

  const login = (role) => {
    setUser((u) => ({
      ...u,
      role,
      isLoggedIn: true,
      avatar:
        role === 'admin'
          ? 'https://randomuser.me/api/portraits/men/1.jpg'
          : role === 'operator'
          ? 'https://randomuser.me/api/portraits/men/12.jpg'
          : 'https://randomuser.me/api/portraits/men/32.jpg',
      name:
        role === 'admin'
          ? 'Admin User'
          : role === 'operator'
          ? 'Operator User'
          : 'Emmanuel',
    }));
  };

  const logout = () => {
    setUser((u) => ({ ...u, role: null, isLoggedIn: false }));
  };

  const updateProfile = (name, avatar) => {
    setUser((u) => ({ ...u, name, avatar }));
  };

  return (
    <UserContext.Provider value={{ user, login, logout, updateProfile }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
