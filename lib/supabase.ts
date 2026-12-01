import 'server-only';
import { createClient } from '@supabase/supabase-js';

// The anon key is public by design (it is also in public/admin.html); row level security limits what it can read.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://sexvpekhjeweykcibhmr.supabase.co';
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNleHZwZWtoamV3ZXlrY2liaG1yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU2MDc0MDAsImV4cCI6MjEwMTE4MzQwMH0.fmFicgxqW9PgPBrhnEXm_rGlkY-UMv53bqLObqr6uKA';

export function anonClient() {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
}
