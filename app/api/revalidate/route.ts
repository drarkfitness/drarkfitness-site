import { revalidateTag } from 'next/cache';
import { anonClient } from '@/lib/supabase';
import { createRevalidateHandler } from '@/lib/revalidate';

export const POST = createRevalidateHandler({
  adminEmails: process.env.ADMIN_EMAILS ?? '',
  getUser: async (token) => {
    const { data, error } = await anonClient().auth.getUser(token);
    return error ? null : data.user;
  },
  // expire: 0 so the next visit after a save shows the change.
  revalidate: (tag) => revalidateTag(tag, { expire: 0 }),
});
