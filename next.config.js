/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/csw",
        destination: "/audit",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
