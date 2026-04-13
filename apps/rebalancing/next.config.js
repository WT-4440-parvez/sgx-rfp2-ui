/** @type {import('next').NextConfig} */
module.exports = {
  port: 5002,
  basePath: '/rebalancing',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/rebalancing' : undefined,
  reactStrictMode: true,
  swcMinify: true
};