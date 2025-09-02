import { useAuth } from './use-auth';

/**
 * Hook for checking user access permissions
 * @returns {Object} Access check functions
 */
export const useAccess = () => {
  const { user } = useAuth();

  const hasAccess = (requiredRoles = []) => {
    if (!requiredRoles.length) return true;
    if (!user?.roles) return false;
    return requiredRoles.some(role => user.roles.includes(role));
  };

  const hasAnyAccess = (roleGroups = []) => {
    return roleGroups.some(roles => hasAccess(roles));
  };

  return {
    hasAccess,
    hasAnyAccess,
    canViewUsers: hasAccess(['admin', 'user-manager']),
    canViewClients: hasAccess(['admin', 'client-manager']),
    canViewSettings: hasAccess(['admin']),
    isAdmin: hasAccess(['admin'])
  };
};