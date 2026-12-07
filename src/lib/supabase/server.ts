import "server-only";

import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

import {
  isSupabaseConfigured,
  supabaseAnonKey,
  supabaseServiceRoleKey,
  supabaseUrl,
} from "./config";

/**
 * Cookie-bound client. Use it for auth and for reads/writes made on behalf of
 * the signed-in user, so Supabase RLS applies.
 */
export async function createSupabaseServerClient() {
  if (!isSupabaseConfigured) {
    throw new Error("Supabase n'est pas configuré.");
  }

  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Server Components cannot set cookies. The proxy refreshes the
          // session and writes the updated cookies on the response.
        }
      },
    },
  });
}

/**
 * Elevated client used for admin writes and uploads. The service-role key is
 * optional: without it we fall back to the signed-in user's client and the
 * admin RLS policies do the enforcement.
 */
export async function createSupabaseWriteClient() {
  if (!isSupabaseConfigured) {
    throw new Error("Supabase n'est pas configuré.");
  }

  if (supabaseServiceRoleKey) {
    return createClient(supabaseUrl, supabaseServiceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
  }

  return createSupabaseServerClient();
}
