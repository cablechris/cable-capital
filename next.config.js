/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        pathname: '/**',
      },
    ],
  },
  output: 'standalone',
  eslint: {
    // Disable ESLint during build
    ignoreDuringBuilds: true,
  },
  experimental: {
    // Disable optimizeCss to prevent critters issues
    optimizeCss: false,
    scrollRestoration: true,
  },
  // One Writing index replaces the old Theses & memos and Research & writing
  // indexes (Dec 2026). Two combined indexes previously replaced the five old ones. Old URLs redirect to
  // their new home so inbound links (external and archived) stay valid.
  // Detail pages under /memos/*, /papers/*, /thesis/*, /blog/* keep their
  // slugs; only the aggregate indexes moved.
  async redirects() {
    return [
      { source: '/work-with-chris', destination: '/advisory', permanent: true },
      { source: '/v2', destination: '/', permanent: true },
      { source: '/v2/barbell', destination: '/barbell', permanent: true },
      { source: '/thesis', destination: '/writing', permanent: true },
      { source: '/research', destination: '/writing', permanent: true },
      { source: '/memos', destination: '/writing', permanent: true },
      { source: '/papers', destination: '/writing', permanent: true },
      { source: '/blog', destination: '/writing', permanent: true },
      { source: '/talks', destination: '/', permanent: true },
    ]
  },
}

module.exports = nextConfig
