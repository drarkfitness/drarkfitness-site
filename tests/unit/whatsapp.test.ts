import { describe, it, expect } from 'vitest';
import { whatsappUrl, WHATSAPP_MESSAGE } from '@/lib/whatsapp';

describe('whatsappUrl', () => {
  it('builds the exact natural message with a source and page reference', () => {
    expect(WHATSAPP_MESSAGE).toBe('Hi Dr. ARK, I saw your website and would like to ask about coaching.');
    expect(whatsappUrl('923329999875', 'ig', 'home')).toBe(
      'https://wa.me/923329999875?text=' + encodeURIComponent('Hi Dr. ARK, I saw your website and would like to ask about coaching. (ref: ig-home)'),
    );
  });

  it('strips anything that is not a digit from the number', () => {
    expect(whatsappUrl('+92 332 9999875', 'direct', 'home')).toMatch(/^https:\/\/wa\.me\/923329999875\?text=/);
  });
});
