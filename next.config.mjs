/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // 启用实验性功能以优化 SSR
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  // 确保客户端组件正确水合
  reactStrictMode: true,
  // 优化构建
  swcMinify: true,
}

export default nextConfig
