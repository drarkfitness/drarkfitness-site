import { describe, it, expect, vi } from 'vitest';
import { createRevalidateHandler, isAllowedTag } from '@/lib/revalidate';

function setup(user: { email: string } | null, opts: { fail?: boolean } = {}) {
  const revalidate = vi.fn();
  const handler = createRevalidateHandler({
    adminEmails: 'drarkfitness@gmail.com, Other@Example.com',
    getUser: async (token: string) => {
      if (opts.fail) throw new Error('auth down');
      return token === 'good' ? user : null;
    },
    revalidate,
  });
  return { handler, revalidate };
}

const req = (body: unknown, token?: string) =>
  new Request('http://localhost/api/revalidate', {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body),
  });

describe('isAllowedTag', () => {
  it.each(['settings', 'results', 'faqs', 'resources', 'content', 'content:program', 'content:conditions/pcos'])('%s is allowed', (t) =>
    expect(isAllowedTag(t)).toBe(true));
  it.each(['', 'users', 'content:', 'content:../x', 'settings;drop'])('%s is refused', (t) => expect(isAllowedTag(t)).toBe(false));
});

describe('POST /api/revalidate', () => {
  it('200 and revalidates each tag for an admin', async () => {
    const { handler, revalidate } = setup({ email: 'drarkfitness@gmail.com' });
    const res = await handler(req({ tags: ['settings', 'faqs'] }, 'good'));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ revalidated: ['settings', 'faqs'] });
    expect(revalidate).toHaveBeenCalledTimes(2);
  });

  it('email match ignores case', async () => {
    const { handler } = setup({ email: 'other@example.com' });
    expect((await handler(req({ tags: ['results'] }, 'good'))).status).toBe(200);
  });

  it('401 without a token', async () => {
    const { handler, revalidate } = setup({ email: 'drarkfitness@gmail.com' });
    expect((await handler(req({ tags: ['settings'] }))).status).toBe(401);
    expect(revalidate).not.toHaveBeenCalled();
  });

  it('401 with an invalid token', async () => {
    const { handler } = setup({ email: 'drarkfitness@gmail.com' });
    expect((await handler(req({ tags: ['settings'] }, 'bad'))).status).toBe(401);
  });

  it('401 when the auth check itself fails', async () => {
    const { handler } = setup({ email: 'drarkfitness@gmail.com' }, { fail: true });
    expect((await handler(req({ tags: ['settings'] }, 'good'))).status).toBe(401);
  });

  it('403 for a signed-in user who is not an admin', async () => {
    const { handler, revalidate } = setup({ email: 'someone@else.com' });
    expect((await handler(req({ tags: ['settings'] }, 'good'))).status).toBe(403);
    expect(revalidate).not.toHaveBeenCalled();
  });

  it('400 for an unknown tag, and nothing is revalidated', async () => {
    const { handler, revalidate } = setup({ email: 'drarkfitness@gmail.com' });
    expect((await handler(req({ tags: ['settings', 'users'] }, 'good'))).status).toBe(400);
    expect(revalidate).not.toHaveBeenCalled();
  });

  it('400 for a missing or empty tag list', async () => {
    const { handler } = setup({ email: 'drarkfitness@gmail.com' });
    expect((await handler(req({}, 'good'))).status).toBe(400);
    expect((await handler(req({ tags: [] }, 'good'))).status).toBe(400);
  });
});
