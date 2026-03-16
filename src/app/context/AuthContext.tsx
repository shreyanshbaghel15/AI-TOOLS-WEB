import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export interface User {
  id: string;
  name: string;
  username: string;
  passwordHash: string;
  createdAt: string;
}

export interface Query {
  id: string;
  userId: string;
  text: string;
  createdAt: string;
}

interface AuthContextType {
  currentUser: User | null;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateName: (name: string) => Promise<{ success: boolean; error?: string }>;
  changePassword: (oldPassword: string, newPassword: string) => Promise<{ success: boolean; error?: string }>;
  deleteAccount: (password: string) => Promise<{ success: boolean; error?: string }>;
  getQueries: () => Query[];
  addQuery: (text: string) => Query;
  getTotalQueries: () => number;
}

const AuthContext = createContext<AuthContextType | null>(null);

async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password + 'softforge_v1_salt_2024');
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

function getUsers(): User[] {
  try {
    return JSON.parse(localStorage.getItem('sf_users') || '[]');
  } catch { return []; }
}

function saveUsers(users: User[]) {
  localStorage.setItem('sf_users', JSON.stringify(users));
}

function getStoredQueries(): Query[] {
  try {
    return JSON.parse(localStorage.getItem('sf_queries') || '[]');
  } catch { return []; }
}

function saveQueries(queries: Query[]) {
  localStorage.setItem('sf_queries', JSON.stringify(queries));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem('sf_session');
    if (userId) {
      const users = getUsers();
      const user = users.find(u => u.id === userId);
      if (user) setCurrentUser(user);
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    const users = getUsers();
    const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (!user) return { success: false, error: 'Invalid username or password' };
    const hash = await hashPassword(password);
    if (hash !== user.passwordHash) return { success: false, error: 'Invalid username or password' };
    localStorage.setItem('sf_session', user.id);
    setCurrentUser(user);
    return { success: true };
  }, []);

  const signup = useCallback(async (name: string, username: string, password: string) => {
    const users = getUsers();
    const exists = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (exists) return { success: false, error: 'Username already taken' };
    const passwordHash = await hashPassword(password);
    const newUser: User = {
      id: crypto.randomUUID(),
      name,
      username,
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    saveUsers([...users, newUser]);
    localStorage.setItem('sf_session', newUser.id);
    setCurrentUser(newUser);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('sf_session');
    setCurrentUser(null);
  }, []);

  const updateName = useCallback(async (name: string) => {
    if (!currentUser) return { success: false, error: 'Not logged in' };
    const users = getUsers();
    const updated = users.map(u => u.id === currentUser.id ? { ...u, name } : u);
    saveUsers(updated);
    const updatedUser = { ...currentUser, name };
    setCurrentUser(updatedUser);
    return { success: true };
  }, [currentUser]);

  const changePassword = useCallback(async (oldPassword: string, newPassword: string) => {
    if (!currentUser) return { success: false, error: 'Not logged in' };
    const oldHash = await hashPassword(oldPassword);
    if (oldHash !== currentUser.passwordHash) return { success: false, error: 'Old password is incorrect' };
    const newHash = await hashPassword(newPassword);
    const users = getUsers();
    const updated = users.map(u => u.id === currentUser.id ? { ...u, passwordHash: newHash } : u);
    saveUsers(updated);
    const updatedUser = { ...currentUser, passwordHash: newHash };
    setCurrentUser(updatedUser);
    return { success: true };
  }, [currentUser]);

  const deleteAccount = useCallback(async (password: string) => {
    if (!currentUser) return { success: false, error: 'Not logged in' };
    const hash = await hashPassword(password);
    if (hash !== currentUser.passwordHash) return { success: false, error: 'Password is incorrect' };
    const users = getUsers().filter(u => u.id !== currentUser.id);
    saveUsers(users);
    const queries = getStoredQueries().filter(q => q.userId !== currentUser.id);
    saveQueries(queries);
    localStorage.removeItem('sf_session');
    setCurrentUser(null);
    return { success: true };
  }, [currentUser]);

  const getQueries = useCallback((): Query[] => {
    if (!currentUser) return [];
    return getStoredQueries()
      .filter(q => q.userId === currentUser.id)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [currentUser]);

  const addQuery = useCallback((text: string): Query => {
    const query: Query = {
      id: crypto.randomUUID(),
      userId: currentUser!.id,
      text,
      createdAt: new Date().toISOString(),
    };
    const queries = getStoredQueries();
    saveQueries([...queries, query]);
    return query;
  }, [currentUser]);

  const getTotalQueries = useCallback((): number => {
    if (!currentUser) return 0;
    return getStoredQueries().filter(q => q.userId === currentUser.id).length;
  }, [currentUser]);

  return (
    <AuthContext.Provider value={{
      currentUser, isLoading,
      login, signup, logout,
      updateName, changePassword, deleteAccount,
      getQueries, addQuery, getTotalQueries,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
