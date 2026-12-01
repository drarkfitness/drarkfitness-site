import type { NextConfig } from 'next';

// Cache Components is off on purpose: the site uses the previous caching model
// (unstable_cache + revalidateTag), which persists across deployments.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Most visitors arrive once from Instagram on mobile data, so inlining the small stylesheet speeds up first paint.
  experimental: { inlineCss: true },
};

export default nextConfig;
