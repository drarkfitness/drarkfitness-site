import { describe, it, expect } from 'vitest';
import { createKeepaliveHandler } from '@/lib/keepalive';

const req = (auth?: string) => new Request('http://localhost/api/keepalive', { headers: auth ? { authorization: auth } : {} });

describe('GET /api/keepalive', () => {
  const ok = createKeepaliveHandler({ secret: 's3cret', ping: async () => '2026-12-02T03:17:00Z' });

  it('200 with the heartbeat time for the cron secret', async () => {
    const res = await ok(req('Bearer s3cret'));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ beatAt: '2026-12-02T03:17:00Z' });
  });

  it('401 without the secret or with a wrong one', async () => {
    expect((await ok(req())).status).toBe(401);
    expect((await ok(req('Bearer nope'))).status).toBe(401);
  });

  it('401 when no secret is configured, so the route is never open', async () => {
    const open = createKeepaliveHandler({ secret: '', ping: async () => 'x' });
    expect((await open(req('Bearer '))).status).toBe(401);
  });

  it('502 when the database call fails', async () => {
    const failing = createKeepaliveHandler({ secret: 's3cret', ping: async () => { throw new Error('paused'); } });
    const res = await failing(req('Bearer s3cret'));
    expect(res.status).toBe(502);
  });
});
