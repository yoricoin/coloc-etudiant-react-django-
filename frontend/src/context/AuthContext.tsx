import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';

export interface User {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  ville: string;
  profession: string;
  date_naissance: string | null;
  telephone: string;
  ecole: string;
  role: 'User' | 'admin' | 'moderateur';
  statut: 'Etudiant' | 'Proprietaire';
  date_joined: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: any) => Promise<void>;
  refreshStatus: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshStatus = async () => {
    try {
      const res = await api.get('/api/status/');
      if (res.data.authenticated) {
        setUser(res.data.user);
      } else {
        setUser(null);
      }
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch of CSRF cookie and auth status
    const initAuth = async () => {
      try {
        await api.get('/api/csrf/'); // Set the CSRF cookie
      } catch (e) {
        console.error("Could not fetch CSRF token", e);
      }
      await refreshStatus();
    };
    initAuth();
  }, []);

  const login = async (username: string, password: string) => {
    const res = await api.post('/api/login/', { username, password });
    if (res.data.authenticated) {
      setUser(res.data.user);
    }
  };

  const register = async (data: any) => {
    await api.post('/api/register/', data);
  };

  const logout = async () => {
    await api.post('/api/logout/');
    setUser(null);
  };

  const updateProfile = async (data: any) => {
    const res = await api.put('/api/profile/update/', data);
    setUser(res.data.user);
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, loading, isAuthenticated, login, register, logout, updateProfile, refreshStatus }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
