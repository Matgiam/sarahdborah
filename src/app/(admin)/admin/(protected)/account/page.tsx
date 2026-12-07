import type { Metadata } from "next";

import { getCurrentUser } from "@/lib/auth";
import AccountForm from "@/components/admin/AccountForm";

export const metadata: Metadata = { title: "Mot de passe" };

export default async function AdminAccountPage() {
  const user = await getCurrentUser();

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-3xl leading-tight tracking-[-0.02em]">
          Compte
        </h1>
        <p className="mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-ink-2">
          Connectée avec <strong>{user?.email}</strong>. Choisissez un mot de
          passe robuste et conservez-le en lieu sûr.
        </p>
      </div>

      <div className="rounded-[0.35rem] border border-ink/10 bg-paper p-5 sm:p-7">
        <h2 className="font-display text-xl">Changer le mot de passe</h2>
        <p className="mt-1.5 mb-5 text-[0.875rem] text-ink-3">
          Huit caractères minimum.
        </p>
        <AccountForm />
      </div>
    </div>
  );
}
