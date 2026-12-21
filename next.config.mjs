/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true
  },
  async redirects() {
    return [
      { source: "/projects", destination: "/#projects", permanent: false },
    ];
  }
};

export default nextConfig;
