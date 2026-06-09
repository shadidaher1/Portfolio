/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Keep production builds green even if a lint rule trips; `npm run lint` still runs locally.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
