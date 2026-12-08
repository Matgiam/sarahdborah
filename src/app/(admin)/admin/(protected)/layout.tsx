import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { getCurrentUser, isAdminUser } from "@/lib/auth";
import { getSiteContent } from "@/lib/cms";
import { splitArtistName } from "@/lib/content";
import { signOut } from "@/app/(admin)/admin/actions";
import AdminNav from "@/components/admin/AdminNav";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// Never prerender: the guard reads the session cookie on every request.
export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");

  const admin = await isAdminUser();
  const content = await getSiteContent();
  const brand = splitArtistName(content.artist.name);

  if (!admin) {
    return (
      <main className="flex min-h-screen items-center justify-center px-5 py-16">
        <div className="w-full max-w-md rounded-[0.4rem] border border-ink/10 bg-cream-2 p-8 text-center">
          <h1 className="font-display text-2xl">Accès refusé</h1>
          <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-2">
            Le compte <strong>{user.email}</strong> est connecté, mais il ne figure
            pas dans la liste des administrateurs.
          </p>
          <p className="mt-3 text-[0.85rem] text-ink-3">
            Ajoutez cet email dans la variable <code>ADMIN_EMAILS</code> ou dans la
            table <code>admins</code> de Supabase.
          </p>
          <form action={signOut} className="mt-7">
            <button
              type="submit"
              className="rounded-full border border-ink/20 px-6 py-3 text-[0.72rem] font-semibold tracking-[0.14em] uppercase transition-colors hover:border-terracotta hover:text-terracotta"
            >
              Se déconnecter
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[92rem] flex-col lg:flex-row">
      <aside className="border-b border-ink/10 px-4 py-5 sm:px-6 lg:w-64 lg:shrink-0 lg:border-r lg:border-b-0 lg:px-5 lg:py-8">
        <div className="mb-5 flex items-center justify-between lg:mb-7 lg:block">
          <div>
            <Link
              href="/admin"
              className="font-display text-lg leading-none"
            >
              {brand.first}
              {brand.last && (
                <>
                  {" "}
                  <span className="text-clay italic">{brand.last}</span>
                </>
              )}
            </Link>
            <p className="mt-1 text-[0.65rem] font-semibold tracking-[0.18em] text-ink-3 uppercase">
              Administration
            </p>
          </div>
          <Link
            href="/fr"
            target="_blank"
            className="text-[0.7rem] font-semibold tracking-[0.1em] text-clay uppercase hover:text-terracotta lg:hidden"
          >
            Voir
          </Link>
        </div>

        <AdminNav />

        <div className="mt-5 hidden border-t border-ink/10 pt-5 lg:block">
          <p className="truncate text-[0.75rem] text-ink-3" title={user.email}>
            {user.email}
          </p>
          <div className="mt-3 flex flex-col gap-2">
            <Link
              href="/fr?edit=1"
              target="_blank"
              className="text-[0.7rem] font-semibold tracking-[0.1em] text-clay uppercase hover:text-terracotta"
            >
              Modifier le site ↗
            </Link>
            <form action={signOut}>
              <button
                type="submit"
                className="text-[0.7rem] font-semibold tracking-[0.1em] text-ink-3 uppercase hover:text-terracotta"
              >
                Se déconnecter
              </button>
            </form>
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-7 sm:px-6 lg:px-10 lg:py-10">
        <div className="mb-6 flex items-center justify-between gap-4 lg:hidden">
          <p className="truncate text-[0.75rem] text-ink-3">{user.email}</p>
          <form action={signOut}>
            <button
              type="submit"
              className="shrink-0 text-[0.68rem] font-semibold tracking-[0.1em] text-ink-3 uppercase hover:text-terracotta"
            >
              Déconnexion
            </button>
          </form>
        </div>
        {children}
      </main>
    </div>
  );
}
