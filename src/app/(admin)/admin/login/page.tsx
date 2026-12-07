import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { getCurrentUser } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import LoginForm from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Connexion" };

// Reads the current session to avoid showing the form to a signed-in admin.
export const dynamic = "force-dynamic";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const user = await getCurrentUser();
  if (user) redirect("/admin");

  const target = next?.startsWith("/admin") && !next.startsWith("//") ? next : "/admin";

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-16">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-clay uppercase">
            Espace privé
          </p>
          <h1 className="font-display mt-3 text-4xl leading-none tracking-[-0.03em]">
            Administration
          </h1>
          <p className="mt-3 text-[0.9rem] text-ink-3">
            Site de Sarah Dborah
          </p>
        </div>

        <div className="rounded-[0.4rem] border border-ink/10 bg-cream-2 p-6 shadow-[0_1px_2px_rgba(30,22,17,0.05)] sm:p-8">
          {isSupabaseConfigured ? (
            <LoginForm next={target} />
          ) : (
            <div className="space-y-4 text-[0.9rem] leading-relaxed text-ink-2">
              <p className="font-display text-xl text-ink">
                Supabase n&apos;est pas encore configuré.
              </p>
              <p>
                Ajoutez <code className="rounded bg-paper px-1.5 py-0.5">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
                et <code className="rounded bg-paper px-1.5 py-0.5">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>{" "}
                dans le fichier <code className="rounded bg-paper px-1.5 py-0.5">.env.local</code>,
                puis redémarrez le serveur.
              </p>
              <p className="text-ink-3">
                Les étapes complètes sont décrites dans le fichier{" "}
                <code className="rounded bg-paper px-1.5 py-0.5">README.md</code>.
              </p>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-[0.75rem] text-ink-3">
          <Link href="/fr" className="link-underline">
            ← Retour au site
          </Link>
        </p>
      </div>
    </main>
  );
}
