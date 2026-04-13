/** @type {import('next').NextConfig} */
module.exports = {
  port: 5001,
  basePath: '/backtesting',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/backtesting' : undefined,
  reactStrictMode: true,
  swcMinify: true
};

