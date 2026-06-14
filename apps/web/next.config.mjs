/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // packages/core ships TypeScript source; let Next transpile it.
  transpilePackages: ["@seatsonar/core"],
};

export default nextConfig;
