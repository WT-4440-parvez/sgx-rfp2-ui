'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { useRoleCheck } from '@/lib/use-role-check';

interface MenuItem {
  label: string;
  href: string;
  icon: string;
  submenu?: { label: string; href: string }[];
}

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const backtestingAccess = useRoleCheck('backtesting');
  const rebalancingAccess = useRoleCheck('rebalancing');
  const onboardingAccess = useRoleCheck('index-onboarding');

  const [expandedMenu, setExpandedMenu] = useState<string | null>('backtesting');

  const menuItems: MenuItem[] = [
    ...(backtestingAccess.hasAccess
      ? [
          {
            label: 'Backtesting',
            href: '/backtesting',
            icon: '📊',
            submenu: [
              { label: 'List', href: '/backtesting/list' },
              { label: 'Add New', href: '/backtesting/add' }
            ]
          }
        ]
      : []),
    ...(rebalancingAccess.hasAccess
      ? [
          {
            label: 'Rebalancing',
            href: '/rebalancing',
            icon: '⚖️',
            submenu: [
              { label: 'List', href: '/rebalancing/list' },
              { label: 'Add New', href: '/rebalancing/add' }
            ]
          }
        ]
      : []),
    ...(onboardingAccess.hasAccess
      ? [
          {
            label: 'Index Onboarding',
            href: '/index-onboarding',
            icon: '🚀',
            submenu: [
              { label: 'List', href: '/index-onboarding/list' },
              { label: 'Add New', href: '/index-onboarding/add' }
            ]
          }
        ]
      : [])
  ];

  const toggleMenu = (label: string) => {
    setExpandedMenu(expandedMenu === label ? null : label);
  };

  const isActive = (href: string) => {
    return pathname.startsWith(href);
  };

  const isSubMenuActive = (href: string) => {
    return pathname === href;
  };

  return (
    <aside className="w-64 bg-sgx-blue-500 text-sgx-white min-h-screen p-4">
      {/* Logo */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-sgx-lightBlue-500">SGX RFP2</h2>
        <p className="text-sm text-sgx-lightGrey-500 mt-1">Multi-Zone Platform</p>
      </div>

      {/* User Info */}
      {user && (
        <div className="bg-sgx-blue-600 rounded-lg p-3 mb-6">
          <p className="text-xs text-sgx-lightGrey-500">Logged in as</p>
          <p className="font-semibold text-sm">{user.name}</p>
          <p className="text-xs text-sgx-lightBlue-300 mt-1">{user.role}</p>
        </div>
      )}

      {/* Navigation Menu */}
      <nav className="space-y-2">
        {menuItems.length > 0 ? (
          menuItems.map((item) => (
            <div key={item.label}>
              {/* Main Menu Item */}
              <button
                onClick={() => toggleMenu(item.label)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition ${
                  isActive(item.href)
                    ? 'bg-sgx-blue-500 text-sgx-white'
                    : 'hover:bg-sgx-blue-600 text-sgx-lightGrey-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-semibold">{item.label}</span>
                </div>
                <span
                  className={`transition-transform ${
                    expandedMenu === item.label ? 'rotate-180' : ''
                  }`}
                >
                  ▼
                </span>
              </button>

              {/* Submenu Items */}
              {expandedMenu === item.label && item.submenu && (
                <div className="mt-1 ml-4 space-y-1 border-l-2 border-sgx-blue-500">
                  {item.submenu.map((subitem) => (
                    <a
                      key={subitem.href}
                      href={subitem.href}
                      className={`flex items-center px-4 py-2 rounded-lg transition text-sm ${
                        isSubMenuActive(subitem.href)
                          ? 'bg-sgx-lightBlue-500 text-sgx-white font-semibold'
                          : 'text-sgx-lightGrey-400 hover:bg-sgx-blue-600'
                      }`}
                    >
                      <span className="inline-block w-2 h-2 rounded-full mr-3 bg-current"></span>
                      {subitem.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <p className="text-sgx-lightGrey-500 text-sm">
              No applications available
            </p>
          </div>
        )}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-4 left-4 right-4">
        <p className="text-xs text-sgx-lightGrey-500 text-center">
          © 2024 SGX RFP2
        </p>
      </div>
    </aside>
  );
}
