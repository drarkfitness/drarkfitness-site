import type { NextConfig } from 'next';

// Cache Components is off on purpose: the site uses the previous caching model
// (unstable_cache + revalidateTag), which persists across deployments.
const nextConfig: NextConfig = {
  poweredByHeader: false,
};

export default nextConfig;
