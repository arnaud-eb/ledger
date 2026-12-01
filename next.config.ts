import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
  reactCompiler: true,
  typedRoutes: true,
  agentRules: false,
};

export default nextConfig;
