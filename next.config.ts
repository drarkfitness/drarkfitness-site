import type { NextConfig } from 'next';

// Cache Components is off on purpose: the site uses the previous caching model
// (unstable_cache + revalidateTag), which persists across deployments.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The hero photo comes from the website's Supabase storage; Next serves it resized, in AVIF or WebP.
  images: {
    formats: ['image/avif', 'image/webp'],
    // Uploads get unique file names, so a resized photo never changes: keep it for 31 days instead of re-making it every 4 hours.
    minimumCacheTTL: 2678400,
    remotePatterns: [{ protocol: 'https', hostname: 'sexvpekhjeweykcibhmr.supabase.co', pathname: '/storage/v1/object/public/**' }],
  },
  // Most visitors arrive once from Instagram on mobile data, so inlining the small stylesheet speeds up first paint.
  experimental: { inlineCss: true },
};

export default nextConfig;
