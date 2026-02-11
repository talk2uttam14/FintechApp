import React, { createContext, useContext, useState } from 'react';
import { authService } from '../Services/AuthServices';

type AuthContextType = {
  isLoggedIn: boolean;
  hasAccount: boolean;
  login: () => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(authService.isLoggedIn());
  const [hasAccount] = useState(authService.hasAccount());

  const login = () => {
    authService.setLoggedIn(true);
    setIsLoggedIn(true);
  };

  const logout = () => {
    authService.setLoggedIn(false);
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, hasAccount, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthVM = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthVM must be used inside AuthProvider');
  return ctx;
};
