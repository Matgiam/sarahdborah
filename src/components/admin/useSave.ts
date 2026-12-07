"use client";

import { useState, useTransition } from "react";
import type { ActionResult } from "@/lib/cms-types";

export type SaveStatus =
  | { ok: true; message: string }
  | { ok: false; message: string }
  | null;

/** Shared saving state for every admin editor. */
export function useSave() {
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<SaveStatus>(null);

  const run = (action: () => Promise<ActionResult>) => {
    setStatus(null);
    startTransition(async () => {
      try {
        const result = await action();
        setStatus(
          result.ok
            ? { ok: true, message: "Modifications enregistrées." }
            : { ok: false, message: result.error },
        );
      } catch {
        setStatus({
          ok: false,
          message: "Enregistrement impossible. Vérifiez votre connexion.",
        });
      }
    });
  };

  return { pending, status, run, setStatus };
}
