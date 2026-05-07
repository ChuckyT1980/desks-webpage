/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  async redirects() {
    return [
      {
        source: '/best-standing-desks-for-home-office.html',
        destination: '/best-standing-desks-for-home-office',
        permanent: true,
      },
      {
        source: '/best-standing-desks.html',
        destination: '/best-standing-desks',
        permanent: true,
      },
      {
        source: '/best-budget-standing-desks.html',
        destination: '/best-budget-standing-desks',
        permanent: true,
      },
      {
        source: '/standing-desk-vs-sitting.html',
        destination: '/standing-desk-vs-sitting',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
