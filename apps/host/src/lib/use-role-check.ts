'use client';

import { useAuth, type UserRole } from './auth-context';

interface RoleAccessConfig {
  backtesting: UserRole[];
  rebalancing: UserRole[];
  'index-onboarding': UserRole[];
}

const ROLE_ACCESS: RoleAccessConfig = {
  backtesting: ['ANALYST', 'ADMIN', 'SUPER_ADMIN'],
  rebalancing: ['PORTFOLIO_MANAGER', 'ADMIN', 'SUPER_ADMIN'],
  'index-onboarding': ['ADMIN', 'SUPER_ADMIN']
};

export function useRoleCheck(appName: keyof RoleAccessConfig) {
  const { user } = useAuth();

  const hasAccess = user ? ROLE_ACCESS[appName].includes(user.role) : false;

  return {
    hasAccess,
    user,
    requiredRoles: ROLE_ACCESS[appName]
  };
}