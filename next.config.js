/** @type {import('next').NextConfig} */
const nextConfig = {
  // Note: Removed 'output: export' to support dynamic routes [shortCode]
  // For static hosting, the redirect will work client-side via JavaScript
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  eslint: {
    dirs: ['src', 'tests'],
  },
};

export default nextConfig;
