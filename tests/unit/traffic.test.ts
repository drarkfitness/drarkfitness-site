import { describe, it, expect } from 'vitest';
import { sourceFrom, pageKey, trackBody } from '@/lib/traffic';

describe('sourceFrom', () => {
  it('reads utm_source first', () => {
    expect(sourceFrom({ utm: 'instagram', referrer: 'https://www.google.com/' })).toBe('ig');
    expect(sourceFrom({ utm: 'tiktok' })).toBe('tt');
    expect(sourceFrom({ utm: 'YouTube' })).toBe('yt');
  });
  it.each([
    ['https://l.instagram.com/?u=x', 'ig'],
    ['https://www.tiktok.com/@drarkfitness', 'tt'],
    ['https://www.youtube.com/watch?v=1', 'yt'],
    ['https://youtu.be/abc', 'yt'],
    ['https://www.google.com.pk/', 'google'],
    ['https://example.org/post', 'other'],
  ])('referrer %s is %s', (referrer, expected) => expect(sourceFrom({ referrer })).toBe(expected));
  it('no utm and no referrer is direct', () => {
    expect(sourceFrom({})).toBe('direct');
    expect(sourceFrom({ utm: '', referrer: '' })).toBe('direct');
  });
  it('an unknown utm is other', () => {
    expect(sourceFrom({ utm: 'newsletter' })).toBe('other');
  });
});

describe('pageKey', () => {
  it.each([
    ['/', 'home'],
    ['/program', 'program'],
    ['/conditions/pcos', 'conditions-pcos'],
    ['/tools/bmr/', 'tools-bmr'],
  ])('%s is %s', (path, key) => expect(pageKey(path)).toBe(key));
});

describe('trackBody', () => {
  it('is the row written to page_views', () => {
    expect(trackBody('whatsapp_click', '/program', 'ig', 'https://l.instagram.com/', true)).toEqual({
      event: 'whatsapp_click', path: '/program', page: 'program', source: 'ig', referrer: 'https://l.instagram.com/', device: 'mobile',
    });
  });
});
