/** Daily ping that keeps the free Supabase project from pausing. Called by Vercel Cron with CRON_SECRET. */
export function createKeepaliveHandler({ secret, ping }: { secret: string; ping: () => Promise<string> }) {
  return async function GET(req: Request): Promise<Response> {
    if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) {
      return Response.json({ error: 'unauthorised' }, { status: 401 });
    }
    try {
      return Response.json({ beatAt: await ping() });
    } catch (err) {
      return Response.json({ error: err instanceof Error ? err.message : 'database unreachable' }, { status: 502 });
    }
  };
}
