/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.resolve.fallback = {
      ...(config.resolve.fallback ?? {}),
      "@farcaster/mini-app-solana": false,
      "pino-pretty": false,
      encoding: false,
    };
    config.externals = [
      ...(config.externals ?? []),
      "pino-pretty",
    ];
    return config;
  },
};

export default nextConfig;
