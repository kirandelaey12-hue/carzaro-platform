import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// The publishable key is designed for browser use. Keep private service-role
// keys out of this file and out of all NEXT_PUBLIC_ variables.
const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://lfzqcgslcqmialnoirbv.supabase.co";
const SUPABASE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "sb_publishable_n7aZ5e6wawR4K44XXg5-AQ_3VEJUhQ3";

let client: SupabaseClient | null = null;

export function getSupabase() {
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) return null;

  if (!client) {
    client = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  }

  return client;
}
