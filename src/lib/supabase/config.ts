/** Supabase environment, shared by server and proxy code. */

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/** The service-role key is optional; when present, admin writes use it. */
export const supabaseServiceRoleKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

export const mediaBucket = process.env.SUPABASE_MEDIA_BUCKET ?? "media";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

/** Emails that are always allowed to administrate the site. */
export function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}
