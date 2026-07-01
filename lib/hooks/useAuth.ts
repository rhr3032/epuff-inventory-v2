import { useAuthStore } from '@/lib/stores/authStore';
import { ROLE_PERMISSIONS } from '@/lib/utils/constants';

export function useAuth() {
  const { user, isLoading, isAuthenticated, login, logout } = useAuthStore();

  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    const permissions =
      ROLE_PERMISSIONS[user.role as keyof typeof ROLE_PERMISSIONS] || [];
    return permissions.includes(permission);
  };

  const isAdmin = user?.role === 'admin';
  const isProductionOperator = user?.role === 'production_operator';
  const isWarehouseStaff = user?.role === 'warehouse_staff';

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
    hasPermission,
    isAdmin,
    isProductionOperator,
    isWarehouseStaff,
  };
}
