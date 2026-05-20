import React, { createContext, useState, useEffect, useContext } from 'react';
import { api } from '../utils/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user profile if token is present on startup
  useEffect(() => {
    const bootstrapAuth = async () => {
      const token = localStorage.getItem('flowboard_token');
      if (token) {
        try {
          const profile = await api.auth.me();
          setUser(profile);
        } catch (error) {
          console.error('Error restoring session:', error.message);
          // Expired or invalid token
          api.auth.logout();
          setUser(null);
        }
      }
      setLoading(false);
    };

    bootstrapAuth();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const profile = await api.auth.login(email, password);
      setUser(profile);
      return profile;
    } catch (error) {
      setUser(null);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const profile = await api.auth.register(userData);
      setUser(profile);
      return profile;
    } catch (error) {
      setUser(null);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    api.auth.logout();
    setUser(null);
  };

  const updateStatus = async (status) => {
    try {
      const result = await api.auth.updateStatus(status);
      setUser(prev => prev ? { ...prev, status: result.status } : null);
      return result;
    } catch (error) {
      console.error('Failed to update online status:', error.message);
      throw error;
    }
  };

  const forceSetUserRole = (newRole) => {
    // Helper to simulate switching roles instantly during client-side evaluation
    setUser(prev => prev ? { ...prev, role: newRole } : null);
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateStatus,
    forceSetUserRole
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
};
