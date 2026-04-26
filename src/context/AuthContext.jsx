import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null);
  const [token,   setToken]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = localStorage.getItem('da_token');
    const u = localStorage.getItem('da_user');
    if (t && u) { setToken(t); setUser(JSON.parse(u)); }
    setLoading(false);
  }, []);

  const login = (tokenVal, userData) => {
    setToken(tokenVal); setUser(userData);
    localStorage.setItem('da_token', tokenVal);
    localStorage.setItem('da_user', JSON.stringify(userData));
  };

  const logout = () => {
    setToken(null); setUser(null);
    localStorage.removeItem('da_token');
    localStorage.removeItem('da_user');
  };

  if (loading) return null;

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
