import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { loginUser, logout } from '../store/slices/authSlice';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  loading: boolean;
  login: (userId?: number) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const dispatch = useAppDispatch();
  const { user, isLoggedIn, loading } = useAppSelector(state => state.auth);

  // auto-login on mount so we skip a login screen for the demo
  useEffect(() => {
    if (!isLoggedIn) {
      dispatch(loginUser(1));
    }
  }, []);

  const login = (userId: number = 1) => {
    dispatch(loginUser(userId));
  };

  const signOut = () => {
    dispatch(logout());
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, loading, login, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
