/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // packages/core ships TypeScript source; let Next transpile it.
  transpilePackages: ["@seatcheck/core"],
};

export default nextConfig;
