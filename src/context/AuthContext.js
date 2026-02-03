import React, { createContext, useContext, useState, useCallback } from 'react';
import { USERS } from '../data/mockData';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = useCallback((role) => {
    const found = USERS.find(u => u.role === role);
    if (found) setUser(found);
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const isAdmin   = user?.role === 'admin';
  const isManager = user?.role === 'manager';
  const isEmployee= user?.role === 'employee';

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin, isManager, isEmployee }}>
      {children}
    </AuthContext.Provider>
  );
};
