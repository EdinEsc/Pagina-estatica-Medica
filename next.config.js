const nextIntlConfig = require('./i18n.config');
const withNextIntl = require('next-intl/plugin')(nextIntlConfig);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
}

module.exports = withNextIntl(nextConfig)