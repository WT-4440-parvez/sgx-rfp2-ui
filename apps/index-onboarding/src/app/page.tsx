'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function IndexOnboardingPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to list page (use relative path to avoid basePath duplication)
    router.push('list');
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-sgx-lightBlue-500 border-t-sgx-green-500 mx-auto"></div>
        <p className="text-sgx-darkGrey-500 mt-4">Loading Index Onboarding Module...</p>
      </div>
    </div>
  );
}

