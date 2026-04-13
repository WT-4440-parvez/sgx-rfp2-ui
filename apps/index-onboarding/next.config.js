/** @type {import('next').NextConfig} */
module.exports = {
  port: 5003,
  basePath: '/index-onboarding',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/index-onboarding' : undefined,
  reactStrictMode: true,
  swcMinify: true
};