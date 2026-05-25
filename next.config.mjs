/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "*.foursquare.com",
      },
    ],

    unoptimized: process.env.NODE_ENV === "development",
  },
};

export default nextConfig;
