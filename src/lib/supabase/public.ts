import "server-only";

import { createClient } from "@supabase/supabase-js";

import {
  isSupabaseConfigured,
  supabaseAnonKey,
  supabaseUrl,
} from "./config";

let publicClient: ReturnType<typeof createClient> | null = null;

/**
 * Read-only client used by the public site. It relies on Supabase RLS to
 * expose only the public content row.
 */
export function createPublicClient() {
  if (!isSupabaseConfigured) return null;

  publicClient ??= createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });

  return publicClient;
}
