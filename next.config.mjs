/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/Tech-Startup_website-',
  trailingSlash: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
    unoptimized: true,
  },
};

export default nextConfig;
