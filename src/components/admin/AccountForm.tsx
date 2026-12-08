"use client";

import { useActionState } from "react";

import { changePassword } from "@/app/(admin)/admin/actions";
import type { ActionResult } from "@/lib/cms-types";
import PasswordInput from "./PasswordInput";

export default function AccountForm() {
  const [state, action, pending] = useActionState<ActionResult | undefined, FormData>(
    changePassword,
    undefined,
  );

  return (
    <form action={action} className="max-w-md space-y-5">
      <label className="block">
        <span className="mb-2 block text-[0.7rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
          Nouveau mot de passe
        </span>
        <PasswordInput
          name="password"
          autoComplete="new-password"
          minLength={8}
          required
          className="w-full rounded-[0.2rem] border border-ink/15 bg-paper px-4 py-3 text-[0.95rem] focus:border-terracotta focus:outline-none"
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-[0.7rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
          Confirmation
        </span>
        <PasswordInput
          name="confirmation"
          autoComplete="new-password"
          minLength={8}
          required
          className="w-full rounded-[0.2rem] border border-ink/15 bg-paper px-4 py-3 text-[0.95rem] focus:border-terracotta focus:outline-none"
        />
      </label>

      {state && (
        <p
          role="status"
          className={`rounded-[0.2rem] px-4 py-3 text-[0.85rem] ${
            state.ok
              ? "bg-[#3f6b3f]/10 text-[#3f6b3f]"
              : "bg-terracotta/10 text-terracotta"
          }`}
        >
          {state.ok ? "Mot de passe mis à jour." : state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-ink px-6 py-3 text-[0.75rem] font-semibold tracking-[0.14em] text-cream uppercase transition-colors hover:bg-terracotta disabled:opacity-60"
      >
        {pending ? "Mise à jour…" : "Mettre à jour"}
      </button>
    </form>
  );
}
