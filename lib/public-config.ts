// Public values only: safe in the browser. Row level security limits what the anon key can do.
export const PUBLIC_SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://sexvpekhjeweykcibhmr.supabase.co';
export const PUBLIC_SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNleHZwZWtoamV3ZXlrY2liaG1yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU2MDc0MDAsImV4cCI6MjEwMTE4MzQwMH0.fmFicgxqW9PgPBrhnEXm_rGlkY-UMv53bqLObqr6uKA';
export const TRACKING_OFF = process.env.NEXT_PUBLIC_TRACKING_OFF === '1';
