import "server-only";

import { cache } from "react";
import type { User } from "@supabase/supabase-js";

import {
  adminEmails,
  isSupabaseConfigured,
  supabaseServiceRoleKey,
} from "./supabase/config";
import {
  createSupabaseServerClient,
  createSupabaseWriteClient,
} from "./supabase/server";

/** The signed-in Supabase user, de-duplicated for the current request. */
export const getCurrentUser = cache(async (): Promise<User | null> => {
  if (!isSupabaseConfigured) return null;

  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return user;
  } catch {
    return null;
  }
});

/**
 * Admin status comes from ADMIN_EMAILS and/or the `admins` table. Keeping both
 * makes the first setup easy while still allowing a database-managed list.
 */
export const isAdminUser = cache(async (): Promise<boolean> => {
  const user = await getCurrentUser();
  if (!user) return false;

  const email = user.email?.toLowerCase() ?? "";
  if (email && adminEmails().includes(email)) return true;

  // The service-role client can read the admins table even before RLS is set
  // up; otherwise the signed-in user's client relies on its select policy.
  try {
    const supabase = await createSupabaseWriteClient();
    const { data, error } = await supabase
      .from("admins")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (error) return false;
    return Boolean(data);
  } catch {
    return false;
  }
});

export async function requireAdmin(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) throw new Error("Vous devez être connectée.");
  if (!(await isAdminUser())) {
    throw new Error("Ce compte n'a pas les droits d'administration.");
  }
  return user;
}

/** True when writes can use the service-role key instead of RLS. */
export function hasServiceRoleKey(): boolean {
  return Boolean(supabaseServiceRoleKey);
}
