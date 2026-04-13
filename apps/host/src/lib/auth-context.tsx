'use client';

import { createContext, useContext, ReactNode, useState, useEffect } from 'react';

export type UserRole = 'ANALYST' | 'PORTFOLIO_MANAGER' | 'ADMIN' | 'SUPER_ADMIN';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo purposes
const MOCK_USERS: { [key: string]: User & { password: string } } = {
  'analyst@sgx.com': {
    id: '1',
    email: 'analyst@sgx.com',
    name: 'Alice Analyst',
    password: 'password123',
    role: 'ANALYST'
  },
  'pm@sgx.com': {
    id: '2',
    email: 'pm@sgx.com',
    name: 'Bob Portfolio',
    password: 'password123',
    role: 'PORTFOLIO_MANAGER'
  },
  'admin@sgx.com': {
    id: '3',
    email: 'admin@sgx.com',
    name: 'Charlie Admin',
    password: 'password123',
    role: 'ADMIN'
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('sgx_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Failed to parse saved user:', error);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 500));

      const mockUser = MOCK_USERS[email];
      if (mockUser && mockUser.password === password) {
        const { password: _, ...userWithoutPassword } = mockUser;
        setUser(userWithoutPassword);
        localStorage.setItem('sgx_user', JSON.stringify(userWithoutPassword));
        return true;
      }
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sgx_user');
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}