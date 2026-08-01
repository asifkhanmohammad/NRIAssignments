import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user } = response.data;
      setToken(token);
      setUser(user);
      setLoading(false);
      return { success: true, user };
    } catch (err) {
      setLoading(false);
      return {
        success: false,
        message: err.response?.data?.message || 'Login failed. Check credentials.'
      };
    }
  };

  const adminLogin = async (email, password) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/admin-login', { email, password });
      const { token, user } = response.data;
      setToken(token);
      setUser(user);
      setLoading(false);
      return { success: true, user };
    } catch (err) {
      setLoading(false);
      return {
        success: false,
        message: err.response?.data?.message || 'Admin login failed.'
      };
    }
  };

  const register = async (name, email, phone, password) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/register', { name, email, phone, password });
      const { token, user } = response.data;
      setToken(token);
      setUser(user);
      setLoading(false);
      return { success: true, user };
    } catch (err) {
      setLoading(false);
      return {
        success: false,
        message: err.response?.data?.message || 'Registration failed.'
      };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const updateUserProfile = (updatedUser) => {
    setUser(prev => ({ ...prev, ...updatedUser }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        adminLogin,
        register,
        logout,
        updateUserProfile,
        isAdmin: user?.role === 'Admin' || user?.role === 'SuperAdmin'
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
