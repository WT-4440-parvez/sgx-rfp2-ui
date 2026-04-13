'use client';

import { useAuth } from '@/lib/auth-context';

export default function Dashboard() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-sgx-blue-500 border-t-sgx-lightBlue-500"></div>
          </div>
          <p className="text-sgx-darkGrey-500 mt-4">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold text-sgx-blue-500 mb-4">
          Please sign in to continue
        </h1>
        <p className="text-sgx-darkGrey-500">You need to log in to access this application.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-sgx-blue-500 mb-2">
          Welcome, {user.name}!
        </h1>
        <p className="text-sgx-darkGrey-500">
          Select an application from the sidebar to get started.
        </p>
      </div>

      {/* Welcome Card */}
      <div className="bg-gradient-to-r from-sgx-blue-500 to-sgx-lightBlue-500 rounded-lg p-8 text-white">
        <h2 className="text-2xl font-bold mb-2">Dashboard</h2>
        <p className="text-sgx-white">
          Welcome to the SGX RFP2 Multi-Zone Application Platform. Use the sidebar navigation to access different modules based on your role and permissions.
        </p>
        <div className="mt-4 flex gap-2">
          <span className="inline-block bg-sgx-white text-sgx-blue-500 px-3 py-1 rounded-full text-sm font-semibold">
            {user.role}
          </span>
          <span className="inline-block bg-sgx-white text-sgx-blue-500 px-3 py-1 rounded-full text-sm font-semibold">
            {user.email}
          </span>
        </div>
      </div>
    </div>
  );
}