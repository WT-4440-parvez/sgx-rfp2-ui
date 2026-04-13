'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

interface MenuItem {
  label: string;
  href: string;
  icon: string;
  submenu?: { label: string; href: string }[];
}

export default function ZoneSidebar() {
  const pathname = usePathname();
  const [expandedMenu, setExpandedMenu] = useState<string | null>('Index Onboarding');

  // Current zone detection: inside zone app, pathname doesn't include basePath
  // So check if we're NOT in other zones
  const isIndexOnboarding = !pathname.startsWith('/backtesting') && !pathname.startsWith('/rebalancing');

  const menuItems: MenuItem[] = [
    {
      label: 'Backtesting',
      href: '/backtesting',
      icon: '📊',
      submenu: [
        { label: 'List', href: '/backtesting/list' },
        { label: 'Add New', href: '/backtesting/add' }
      ]
    },
    {
      label: 'Rebalancing',
      href: '/rebalancing',
      icon: '⚖️',
      submenu: [
        { label: 'List', href: '/rebalancing/list' },
        { label: 'Add New', href: '/rebalancing/add' }
      ]
    },
    {
      label: 'Index Onboarding',
      href: '/index-onboarding',
      icon: '🚀',
      submenu: [
        { label: 'List', href: isIndexOnboarding ? 'list' : '/index-onboarding/list' },
        { label: 'Add New', href: isIndexOnboarding ? 'add' : '/index-onboarding/add' }
      ]
    }
  ];

  const toggleMenu = (label: string) => {
    setExpandedMenu(expandedMenu === label ? null : label);
  };

  const isActive = (href: string) => {
    return pathname.startsWith(href.startsWith('/') ? href : '/' + href);
  };

  const isSubMenuActive = (href: string) => {
    // For relative paths, check if pathname ends with that segment
    if (!href.startsWith('/')) {
      return pathname.endsWith('/' + href);
    }
    return pathname === href;
  };

  const isWithinZone = (href: string) => {
    // Relative paths are within the zone; absolute paths starting with /index-onboarding are too
    return !href.startsWith('/') || href.startsWith('/index-onboarding');
  };

  return (
    <aside className="w-64 bg-sgx-blue-500 text-sgx-white min-h-screen p-4">
      {/* Logo */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-sgx-lightBlue-500">SGX RFP2</h2>
        <p className="text-sm text-sgx-lightGrey-500 mt-1">Multi-Zone Platform</p>
      </div>

      {/* Navigation Menu */}
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <div key={item.label}>
            {/* Main Menu Item */}
            <button
              onClick={() => {
                toggleMenu(item.label);
                // If navigating to another zone, do full page navigation directly to list page
                if (!isWithinZone(item.href)) {
                  window.location.href = item.href + '/list';
                }
              }}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition ${
                isActive(item.href)
                  ? 'bg-sgx-blue-400 text-sgx-white'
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
              <div className="mt-1 ml-4 space-y-1 border-l-2 border-sgx-blue-400">
                {item.submenu.map((subitem) => {
                  // Use Link for same-zone navigation (SPA), anchor for cross-zone
                  if (isWithinZone(subitem.href)) {
                    return (
                      <Link
                        key={subitem.href}
                        href={subitem.href}
                        className={`flex items-center px-4 py-2 rounded-lg transition text-sm block ${
                          isSubMenuActive(subitem.href)
                            ? 'bg-sgx-lightBlue-500 text-sgx-white font-semibold'
                            : 'text-sgx-lightGrey-400 hover:bg-sgx-blue-600'
                        }`}
                      >
                        <span className="inline-block w-2 h-2 rounded-full mr-3 bg-current"></span>
                        {subitem.label}
                      </Link>
                    );
                  }
                  return (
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
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-4 left-4 right-4">
        <a
          href="/"
          className="block text-center py-2 px-4 bg-sgx-lightBlue-500 text-sgx-white rounded-lg hover:bg-opacity-90 transition text-sm font-semibold"
        >
          Back to Dashboard
        </a>
        <p className="text-xs text-sgx-lightGrey-500 text-center mt-4">
          © 2024 SGX RFP2
        </p>
      </div>
    </aside>
  );
}
