import { useAuthStore } from '@/stores/authStore';

/**
 * Hook for authentication state and actions
 * @returns {Object} Auth state and functions
 */
export const useAuth = () => {
  const { user, isAuthenticated, login, logout } = useAuthStore();

  return {
    user,
    isAuthenticated,
    login,
    logout
  };
};