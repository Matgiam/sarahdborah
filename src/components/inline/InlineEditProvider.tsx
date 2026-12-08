"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";

import { saveInlineEdits } from "@/app/(admin)/admin/actions";
import { getIn, setIn, type Path } from "@/lib/admin-utils";
import type { SiteContent } from "@/lib/cms-types";
import { patchKey, type InlinePatch } from "@/lib/inline-edit";

type InlineEditContextValue = {
  /** True once we know whether the visitor is an admin. */
  ready: boolean;
  canEdit: boolean;
  editing: boolean;
  busy: boolean;
  error: string | null;
  dirtyCount: number;
  start: () => void;
  cancel: () => void;
  save: () => void;
  stop: () => void;
  setValue: (path: Path, value: string | number) => void;
  valueAt: <T>(path: Path, fallback: T) => T;
};

const InlineEditContext = createContext<InlineEditContextValue | null>(null);

/**
 * Sticky toolbar + draft state for the admin-only inline editor. The draft
 * lives in the site layout so an artist can edit several pages before saving.
 */
export default function InlineEditProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [canEdit, setCanEdit] = useState(false);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [draft, setDraft] = useState<SiteContent | null>(null);
  const [dirty, setDirty] = useState<Set<string>>(new Set());

  const start = useCallback(async () => {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/editor/content", {
        cache: "no-store",
      });
      if (!response.ok) throw new Error("Impossible de charger le contenu.");
      const data = (await response.json()) as { content?: SiteContent };
      if (!data.content) throw new Error("Contenu indisponible.");
      setDraft(data.content);
      setDirty(new Set());
      setEditing(true);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Impossible d'activer le mode édition.",
      );
    } finally {
      setBusy(false);
    }
  }, []);

  /* Discover admin status once, and auto-enable from /fr?edit=1. */
  useEffect(() => {
    let cancelled = false;

    fetch("/api/editor/session", { cache: "no-store" })
      .then((response) => response.json())
      .then((data: { admin?: boolean }) => {
        if (cancelled) return;
        setReady(true);
        setCanEdit(Boolean(data.admin));
        if (data.admin && window.location.search.includes("edit")) {
          void start();
        }
      })
      .catch(() => {
        if (!cancelled) setReady(true);
      });

    return () => {
      cancelled = true;
    };
  }, [start]);

  /* Room for the fixed toolbar, and Ctrl/Cmd+S as a shortcut. */
  useEffect(() => {
    document.body.style.paddingBottom = editing ? "5.5rem" : "";
    return () => {
      document.body.style.paddingBottom = "";
    };
  }, [editing]);

  const save = useCallback(() => {
    if (!draft || dirty.size === 0 || busy) return;

    const patches: InlinePatch[] = [];
    for (const key of dirty) {
      const path = JSON.parse(key) as Path;
      const value = getIn<unknown>(draft, path);
      if (typeof value === "string" || typeof value === "number") {
        patches.push({ path, value });
      }
    }

    setBusy(true);
    setError(null);
    saveInlineEdits(patches)
      .then((result) => {
        if (!result.ok) {
          setError(result.error);
          return;
        }
        setDirty(new Set());
        router.refresh();
      })
      .catch(() => {
        setError("Enregistrement impossible. Vérifiez votre connexion.");
      })
      .finally(() => setBusy(false));
  }, [busy, dirty, draft, router]);

  useEffect(() => {
    if (!editing) return;
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        save();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [editing, save]);

  const cancel = useCallback(() => {
    if (dirty.size > 0) {
      const leave = window.confirm(
        "Des modifications ne sont pas enregistrées. Les abandonner ?",
      );
      if (!leave) return;
    }
    setDraft(null);
    setDirty(new Set());
    setError(null);
    setEditing(false);
  }, [dirty.size]);

  const stop = useCallback(() => {
    if (dirty.size > 0) {
      const leave = window.confirm(
        "Des modifications ne sont pas enregistrées. Quitter le mode édition ?",
      );
      if (!leave) return;
    }
    setEditing(false);
  }, [dirty.size]);

  const setValue = useCallback((path: Path, value: string | number) => {
    setDraft((current) => (current ? setIn(current, path, value) : current));
    setDirty((current) => {
      const next = new Set(current);
      next.add(patchKey(path));
      return next;
    });
  }, []);

  const valueAt = useCallback(
    <T,>(path: Path, fallback: T): T => {
      if (!editing || !draft) return fallback;
      const value = getIn<T>(draft, path);
      return value === undefined || value === null ? fallback : value;
    },
    [draft, editing],
  );

  const context = useMemo<InlineEditContextValue>(
    () => ({
      ready,
      canEdit,
      editing,
      busy,
      error,
      dirtyCount: dirty.size,
      start,
      cancel,
      save,
      stop,
      setValue,
      valueAt,
    }),
    [
      ready,
      canEdit,
      editing,
      busy,
      error,
      dirty.size,
      start,
      cancel,
      save,
      stop,
      setValue,
      valueAt,
    ],
  );

  return (
    <InlineEditContext.Provider value={context}>
      {children}

      {canEdit && !editing && (
        <button
          type="button"
          onClick={() => void start()}
          disabled={busy}
          className="fixed right-4 bottom-4 z-[140] inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[0.72rem] font-semibold tracking-[0.14em] text-cream uppercase shadow-[0_12px_35px_rgba(30,22,17,0.3)] transition-colors hover:bg-terracotta disabled:opacity-60 sm:right-6 sm:bottom-6"
        >
          <PencilIcon />
          {busy ? "Ouverture…" : "Modifier le site"}
        </button>
      )}

      {editing && (
        <div className="fixed inset-x-0 bottom-0 z-[140] border-t border-cream/15 bg-ink/95 text-cream shadow-[0_-12px_35px_rgba(30,22,17,0.25)] backdrop-blur">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
            <p className="flex min-w-0 flex-1 items-center gap-2 text-[0.8rem]">
              <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-gold-2" />
              <span className="truncate">
                Mode édition
                {dirty.size > 0
                  ? ` — ${dirty.size} modification${dirty.size > 1 ? "s" : ""}`
                  : " — cliquez sur un texte, une image ou l'icône crayon"}
              </span>
            </p>

            {error && (
              <p className="order-last w-full text-[0.78rem] text-[#ffb4a2] sm:order-none sm:w-auto">
                {error}
              </p>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={cancel}
                className="rounded-full px-3 py-2 text-[0.68rem] font-semibold tracking-[0.12em] text-cream/70 uppercase transition-colors hover:text-cream"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={stop}
                className="rounded-full px-3 py-2 text-[0.68rem] font-semibold tracking-[0.12em] text-cream/70 uppercase transition-colors hover:text-cream"
              >
                Quitter
              </button>
              <button
                type="button"
                onClick={save}
                disabled={busy || dirty.size === 0}
                className="rounded-full bg-gold-2 px-5 py-2.5 text-[0.68rem] font-semibold tracking-[0.12em] text-ink uppercase transition-colors hover:bg-cream disabled:cursor-not-allowed disabled:opacity-50"
              >
                {busy ? "Enregistrement…" : "Enregistrer"}
              </button>
            </div>
          </div>
        </div>
      )}
    </InlineEditContext.Provider>
  );
}

export function useInlineEdit(): InlineEditContextValue {
  const context = useContext(InlineEditContext);
  if (!context) {
    throw new Error("useInlineEdit must be used inside InlineEditProvider.");
  }
  return context;
}

function PencilIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
      <path
        d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
