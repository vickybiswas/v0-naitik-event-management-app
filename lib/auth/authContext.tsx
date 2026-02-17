/**
 * Authentication Context - Client-side auth simulation
 * Manages login state, user session, and role-based redirects
 */

'use client';

import { createContext, useContext, useEffect, ReactNode } from 'react';
import { useDataStore } from '@/lib/data/dataStore';
import type { User } from '@/lib/data/types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (userId: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const currentUserId = useDataStore((state) => state.currentUserId);
  const users = useDataStore((state) => state.users);
  const isInitialized = useDataStore((state) => state.isInitialized);
  const setCurrentUser = useDataStore((state) => state.setCurrentUser);
  const initialize = useDataStore((state) => state.initialize);

  // Initialize data store on mount
  useEffect(() => {
    if (!isInitialized) {
      initialize();
    }
  }, [isInitialized, initialize]);

  const user = currentUserId ? users.find((u) => u.id === currentUserId) || null : null;

  const handleLogin = (userId: string) => {
    setCurrentUser(userId);
  };

  const handleLogout = () => {
    setCurrentUser('');
  };

  const value: AuthContextType = {
    user,
    isLoading: !isInitialized,
    isAuthenticated: !!user,
    login: handleLogin,
    logout: handleLogout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
