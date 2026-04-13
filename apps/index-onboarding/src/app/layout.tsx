import type { Metadata } from 'next';
import './globals.css';
import Breadcrumb from './breadcrumb';
import ZoneSidebar from './sidebar';

export const metadata: Metadata = {
  title: 'Index Onboarding - SGX RFP2',
  description: 'Index Onboarding application'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-sgx-bg-grey flex flex-col">
          {/* Top Navigation */}
          <nav className="bg-sgx-lightBlue-500 text-white p-4 sticky top-0 z-50">
            <div className="flex items-center justify-between px-4">
              <h1 className="text-2xl font-bold">SGX RFP2</h1>
              <div className="text-sm text-sgx-lightGrey-300">Index Onboarding Module</div>
            </div>
          </nav>

          {/* Main Layout with Sidebar */}
          <div className="flex flex-1 overflow-hidden">
            <ZoneSidebar />
            
            {/* Main Content */}
            <main className="flex-1 overflow-auto p-8">
              <Breadcrumb />
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}