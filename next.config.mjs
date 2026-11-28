/** @type {import('next').NextConfig} */
const nextConfig = {
  assetPrefix: "/asociatiayaga",
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/asociatiayaga/:path*",
          destination: "/:path*",
        },
      ],
    }
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
