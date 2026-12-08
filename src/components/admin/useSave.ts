"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { ActionResult } from "@/lib/cms-types";

export type SaveStatus =
  | { ok: true; message: string }
  | { ok: false; message: string }
  | null;

/** Shared saving state for every admin editor. */
export function useSave() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<SaveStatus>(null);

  const run = (action: () => Promise<ActionResult>, onSuccess?: () => void) => {
    setStatus(null);
    startTransition(async () => {
      try {
        const result = await action();
        if (result.ok) {
          setStatus({ ok: true, message: "Modifications enregistrées." });
          onSuccess?.();
          // Refresh server components so the admin sees the saved content as the
          // new baseline (and stale client router cache doesn't resurrect old data).
          router.refresh();
        } else {
          setStatus({ ok: false, message: result.error });
        }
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
