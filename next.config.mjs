/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/cross_border_business_caafral_v1.html', destination: '/', permanent: true },
      { source: '/:path*/index.html', destination: '/:path*', permanent: true },
      { source: '/es', destination: '/', permanent: false }
    ];
  }
};

export default nextConfig;
