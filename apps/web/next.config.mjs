/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export so the demo frontend can be hosted on any static host
  // (Netlify Drop, GitHub Pages, etc.). The NestJS API is optional at
  // runtime — the frontend falls back to bundled seed data without it.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
