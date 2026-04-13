/** @type {import('next').NextConfig} */
const nextConfig = {
  port: 5000,
  reactStrictMode: true,
  swcMinify: true,
  
  async rewrites() {
    return {
      beforeFiles: [
        // Zone rewrites - delegate to respective apps
        {
          source: '/backtesting/:path*',
          destination: 'http://localhost:5001/backtesting/:path*'
        },
        {
          source: '/rebalancing/:path*',
          destination: 'http://localhost:5002/rebalancing/:path*'
        },
        {
          source: '/index-onboarding/:path*',
          destination: 'http://localhost:5003/index-onboarding/:path*'
        }
      ]
    };
  }
};

module.exports = nextConfig;