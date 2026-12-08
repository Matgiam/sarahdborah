"use client";

import { useActionState } from "react";

import { signIn, type LoginState } from "@/app/(admin)/admin/actions";
import PasswordInput from "./PasswordInput";

export default function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(
    signIn,
    undefined,
  );

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="next" value={next} />

      <label className="block">
        <span className="mb-2 block text-[0.7rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
          Adresse e-mail
        </span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          placeholder="vous@exemple.com"
          className="w-full rounded-[0.2rem] border border-ink/15 bg-paper px-4 py-3.5 text-[0.95rem] text-ink transition-colors placeholder:text-ink-3/60 focus:border-terracotta focus:outline-none"
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-[0.7rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
          Mot de passe
        </span>
        <PasswordInput
          name="password"
          autoComplete="current-password"
          required
          className="w-full rounded-[0.2rem] border border-ink/15 bg-paper px-4 py-3.5 text-[0.95rem] text-ink transition-colors focus:border-terracotta focus:outline-none"
        />
      </label>

      {state?.error && (
        <p role="alert" className="rounded-[0.2rem] bg-terracotta/10 px-4 py-3 text-[0.85rem] text-terracotta">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-ink px-8 py-4 text-[0.8rem] font-semibold tracking-[0.16em] text-cream uppercase transition-colors duration-500 hover:bg-terracotta disabled:opacity-60"
      >
        {pending ? "Connexion…" : "Se connecter"}
      </button>
    </form>
  );
}
