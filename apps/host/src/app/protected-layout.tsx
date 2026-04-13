'use client';

import { ReactNode, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import Sidebar from './sidebar';

const PUBLIC_PATHS = ['/login', '/api'];

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isLoading, logout } = useAuth();

  useEffect(() => {
    if (isLoading) return;

    // Check if current path is public
    const isPublicPath = PUBLIC_PATHS.some(path => pathname.startsWith(path));

    // Redirect to login if not authenticated and trying to access protected route
    if (!user && !isPublicPath) {
      router.push('/login');
    }
  }, [user, isLoading, pathname, router]);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  // Don't show sidebar on login page
  const showSidebar = user && !pathname.startsWith('/login');

  return (
    <div className="min-h-screen bg-sgx-bg-grey flex flex-col">
      {/* Top Navigation Bar */}
      <nav className="bg-sgx-blue-500 text-sgx-white p-4 sticky top-0 z-50">
        <div className="flex justify-between items-center px-4">
          <Link href="/" className="text-2xl font-bold hover:text-sgx-lightBlue-500 transition flex items-center gap-2">
            <span>SGX RFP2</span>
          </Link>
          <div className="flex gap-4 items-center">
            {user && (
              <>
                <div className="flex items-center gap-2 px-4 py-2 bg-sgx-blue-600 rounded-lg">
                  <span className="text-sm font-semibold">{user.name}</span>
                  <span className="text-xs text-sgx-lightBlue-300">({user.role})</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-sgx-red-500 hover:bg-sgx-red-600 text-white font-semibold py-2 px-4 rounded transition"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Main Layout with Sidebar */}
      <div className="flex flex-1 overflow-hidden">
        {showSidebar && <Sidebar />}
        
        {/* Main Content */}
        <main className={`flex-1 overflow-auto ${showSidebar ? 'p-8' : 'p-8'}`}>
          {children}
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-sgx-darkGrey-700 text-sgx-white p-4 mt-12">
        <div className="container mx-auto text-center text-sm">
          <p>&copy; 2024 SGX RFP2 Multi-Zone Application. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
