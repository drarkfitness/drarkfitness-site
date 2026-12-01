const TAG = /^(settings|results|faqs|resources|content(:[a-z0-9-]+(\/[a-z0-9-]+)*)?)$/;

export function isAllowedTag(tag: string): boolean {
  return TAG.test(tag);
}

interface Deps {
  adminEmails: string;
  getUser: (token: string) => Promise<{ email?: string | null } | null>;
  revalidate: (tag: string) => void;
}

const json = (body: unknown, status: number) => Response.json(body, { status });

/** Lets a signed-in admin refresh cached pages after saving in the admin. */
export function createRevalidateHandler({ adminEmails, getUser, revalidate }: Deps) {
  const admins = new Set(adminEmails.split(',').map((e) => e.trim().toLowerCase()).filter(Boolean));
  return async function POST(req: Request): Promise<Response> {
    const token = req.headers.get('authorization')?.match(/^Bearer (.+)$/)?.[1];
    if (!token) return json({ error: 'sign in required' }, 401);

    let user: { email?: string | null } | null = null;
    try {
      user = await getUser(token);
    } catch {
      user = null;
    }
    if (!user) return json({ error: 'sign in required' }, 401);
    if (!user.email || !admins.has(user.email.toLowerCase())) return json({ error: 'not an admin' }, 403);

    const body = (await req.json().catch(() => null)) as { tags?: unknown } | null;
    const tags = Array.isArray(body?.tags) ? body.tags : [];
    if (tags.length === 0 || !tags.every((t): t is string => typeof t === 'string' && isAllowedTag(t))) {
      return json({ error: 'unknown tag' }, 400);
    }
    tags.forEach(revalidate);
    return json({ revalidated: tags }, 200);
  };
}
