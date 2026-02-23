import React, { createContext, useEffect, useState } from 'react';
import type { AuthContextType, User } from '../types/Index';

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const saved = localStorage.getItem('fakeUser');
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  const login = (email: string, password: string) => {
    const newUser = { name: email.split('@')[0], email };
    setUser(newUser);
    localStorage.setItem('fakeUser', JSON.stringify(newUser));
  };

  const signup = (name: string, email: string, password: string) => {
    const newUser = { name, email };
    setUser(newUser);
    localStorage.setItem('fakeUser', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fakeUser');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
