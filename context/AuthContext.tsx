
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types.ts';
import { AUTH_STORAGE_KEY } from '../constants.tsx';

declare global {
  interface Window {
    ethereum?: any;
  }
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, name: string) => void;
  register: (email: string, name: string) => void;
  connectWallet: () => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem(AUTH_STORAGE_KEY);
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = (email: string, name: string) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      joinedDate: new Date().toISOString()
    };
    setUser(newUser);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
  };

  const register = (email: string, name: string) => {
    login(email, name);
  };

  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        const walletAddress = accounts[0];
        
        const newUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          walletAddress,
          name: `User ${walletAddress.substring(0, 6)}...`,
          joinedDate: new Date().toISOString()
        };
        
        setUser(newUser);
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
      } catch (error) {
        console.error("User denied account access", error);
        throw error;
      }
    } else {
      alert('Please install MetaMask or another Web3 wallet!');
      throw new Error('No ethereum provider found');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, connectWallet, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
