'use client';

import { usePathname } from 'next/navigation';

interface Breadcrumb {
  label: string;
  href: string;
}

const BREADCRUMB_MAP: { [key: string]: Breadcrumb[] } = {
  '/rebalancing': [
    { label: 'Dashboard', href: '/' },
    { label: 'Rebalancing', href: '/rebalancing' }
  ],
  '/rebalancing/list': [
    { label: 'Dashboard', href: '/' },
    { label: 'Rebalancing', href: '/rebalancing' },
    { label: 'List', href: '/rebalancing/list' }
  ],
  '/rebalancing/add': [
    { label: 'Dashboard', href: '/' },
    { label: 'Rebalancing', href: '/rebalancing' },
    { label: 'Add New', href: '/rebalancing/add' }
  ]
};

export default function Breadcrumb() {
  const pathname = usePathname();
  const breadcrumbs = BREADCRUMB_MAP[pathname] || [];

  if (breadcrumbs.length === 0) return null;

  return (
    <nav className="mb-6 flex items-center gap-2 text-sm">
      {breadcrumbs.map((breadcrumb, index) => (
        <div key={breadcrumb.href} className="flex items-center gap-2">
          {index > 0 && <span className="text-sgx-lightGrey-500">/</span>}
          {index === breadcrumbs.length - 1 ? (
            <span className="font-semibold text-sgx-darkGrey-500">
              {breadcrumb.label}
            </span>
          ) : (
            <a
              href={breadcrumb.href}
              className="text-sgx-green-500 hover:underline transition"
            >
              {breadcrumb.label}
            </a>
          )}
        </div>
      ))}
    </nav>
  );
}
