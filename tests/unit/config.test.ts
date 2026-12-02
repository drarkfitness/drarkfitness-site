import { describe, expect, it } from 'vitest';
import config from '@/next.config';

describe('image settings', () => {
  it('keeps resized photos cached for at least a month, so Vercel does not redo them every few hours', () => {
    expect(config.images?.minimumCacheTTL).toBeGreaterThanOrEqual(2592000);
  });
});
