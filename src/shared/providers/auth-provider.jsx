import { createContext, useContext, useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const { user, isAuthenticated, login, logout } = useAuthStore();

  useEffect(() => {
    // Simulate checking for existing auth token on app load
    const mockUser = {
      id: '1',
      name: 'Admin User',
      email: 'admin@example.com',
      roles: ['admin', 'user-manager', 'client-manager']
    };

    // Auto-login for demo purposes
    if (!isAuthenticated) {
      login(mockUser);
    }
  }, [isAuthenticated, login]);

  const value = {
    user,
    isAuthenticated,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};