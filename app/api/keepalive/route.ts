import { anonClient } from '@/lib/supabase';
import { createKeepaliveHandler } from '@/lib/keepalive';

export const dynamic = 'force-dynamic';

export const GET = createKeepaliveHandler({
  secret: process.env.CRON_SECRET ?? '',
  ping: async () => {
    const { data, error } = await anonClient().rpc('keepalive');
    if (error) throw new Error(error.message);
    return String(data);
  },
});
