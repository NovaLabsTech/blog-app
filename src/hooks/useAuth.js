
import React, { createContext, useContext, useEffect, useState } from 'react';
import { getStoredUsers, saveStoredUsers } from '../utils/adminData';

const AuthContext = createContext(null);
const STORAGE_KEY = 'chrisblog_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  }, [user]);

  function login({ username, password }) {
    const enteredName = (username || 'admin').trim().toLowerCase();
    const users = getStoredUsers();
    const matchingUser = users.find((entry) => entry.username.toLowerCase() === enteredName);

    if (matchingUser && matchingUser.password === password) {
      const u = { username: matchingUser.username, isAdmin: matchingUser.role === 'admin', role: matchingUser.role || 'user' };
      setUser(u);
      return { ok: true, user: u };
    }

    return { ok: false, error: 'Invalid credentials' };
  }

  function logout() {
    setUser(null);
  }

  function addUser({ username, password, role }) {
    const normalizedUsername = (username || '').trim().toLowerCase();
    const safePassword = (password || '').trim();

    if (!normalizedUsername || !safePassword) {
      return { ok: false, error: 'Username and password are required' };
    }

    const users = getStoredUsers();
    const exists = users.some((entry) => entry.username.toLowerCase() === normalizedUsername);
    if (exists) {
      return { ok: false, error: 'User already exists' };
    }

    const nextUsers = [...users, { username: normalizedUsername, password: safePassword, role: role === 'admin' ? 'admin' : 'user' }];
    saveStoredUsers(nextUsers);
    return { ok: true };
  }

  return React.createElement(
    AuthContext.Provider,
    { value: { user, login, logout, addUser } },
    children
  );
}

export default function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
