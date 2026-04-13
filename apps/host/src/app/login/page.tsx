'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const success = await login(email, password);
    if (success) {
      router.push('/');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen bg-sgx-bg-grey flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-sgx-blue-500 mb-2">SGX RFP2</h1>
          <p className="text-sgx-darkGrey-500">Multi-Zone Application Platform</p>
        </div>

        {/* Login Form */}
        <div className="bg-sgx-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-sgx-blue-500 mb-6">Sign In</h2>

          {error && (
            <div className="mb-4 p-4 bg-sgx-bg-red-100 border border-sgx-red-500 text-sgx-red-500 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-sgx-darkGrey-500 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2 border border-sgx-lightGrey-500 rounded focus:outline-none focus:border-sgx-blue-500"
                required
                disabled={isLoading}
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-medium text-sgx-darkGrey-500 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2 border border-sgx-lightGrey-500 rounded focus:outline-none focus:border-sgx-blue-500"
                required
                disabled={isLoading}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-sgx-blue-500 text-sgx-white font-semibold py-2 rounded hover:bg-opacity-90 transition disabled:opacity-50"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 pt-6 border-t border-sgx-lightGrey-500">
            <p className="text-sm text-sgx-darkGrey-500 font-semibold mb-3">
              Demo Credentials:
            </p>
            <div className="space-y-2 text-xs text-sgx-darkGrey-500">
              <div>
                <p className="font-semibold text-sgx-blue-500">Analyst</p>
                <p>Email: analyst@sgx.com | Password: password123</p>
              </div>
              <div>
                <p className="font-semibold text-sgx-green-500">Portfolio Manager</p>
                <p>Email: pm@sgx.com | Password: password123</p>
              </div>
              <div>
                <p className="font-semibold text-sgx-purple-500">Admin</p>
                <p>Email: admin@sgx.com | Password: password123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
