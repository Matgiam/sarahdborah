"use client";

import type {
  ReactNode,
  ButtonHTMLAttributes,
  TextareaHTMLAttributes,
  InputHTMLAttributes,
} from "react";
import type { I18nText } from "@/lib/i18n";
import type { SaveStatus } from "./useSave";

const inputClass =
  "w-full rounded-[0.2rem] border border-ink/15 bg-paper px-3.5 py-2.5 text-[0.925rem] text-ink transition-colors placeholder:text-ink-3/60 focus:border-terracotta focus:outline-none";

/* ------------------------------------------------------------------ */
/*  Layout                                                             */
/* ------------------------------------------------------------------ */

export function Card({
  title,
  description,
  children,
  actions,
}: {
  title?: string;
  description?: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <section className="rounded-[0.35rem] border border-ink/10 bg-paper p-5 shadow-[0_1px_2px_rgba(30,22,17,0.04)] sm:p-7">
      {(title || actions) && (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && <h2 className="font-display text-xl leading-tight">{title}</h2>}
            {description && (
              <p className="mt-1.5 max-w-xl text-[0.875rem] leading-relaxed text-ink-3">
                {description}
              </p>
            )}
          </div>
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

export function Field({
  label,
  hint,
  children,
  className = "",
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[0.7rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
        {label}
      </span>
      {children}
      {hint && <span className="mt-1.5 block text-[0.75rem] text-ink-3">{hint}</span>}
    </label>
  );
}

/* ------------------------------------------------------------------ */
/*  Inputs                                                             */
/* ------------------------------------------------------------------ */

export function TextField({
  label,
  hint,
  className = "",
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
  className?: string;
}) {
  return (
    <Field label={label} hint={hint} className={className}>
      <input {...props} className={inputClass} />
    </Field>
  );
}

export function TextAreaField({
  label,
  hint,
  rows = 4,
  className = "",
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  hint?: string;
  className?: string;
}) {
  return (
    <Field label={label} hint={hint} className={className}>
      <textarea {...props} rows={rows} className={`${inputClass} resize-y`} />
    </Field>
  );
}

export function I18nField({
  label,
  value,
  onChange,
  multiline = false,
  rows = 3,
}: {
  label: string;
  value: I18nText;
  onChange: (next: I18nText) => void;
  multiline?: boolean;
  rows?: number;
}) {
  return (
    <div>
      <p className="mb-1.5 text-[0.7rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
        {label}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {(["fr", "en"] as const).map((locale) => (
          <label key={locale} className="block">
            <span className="mb-1 block text-[0.68rem] font-semibold tracking-[0.14em] text-clay uppercase">
              {locale}
            </span>
            {multiline ? (
              <textarea
                value={value[locale] ?? ""}
                rows={rows}
                onChange={(event) =>
                  onChange({ ...value, [locale]: event.target.value })
                }
                className={`${inputClass} resize-y`}
              />
            ) : (
              <input
                value={value[locale] ?? ""}
                onChange={(event) =>
                  onChange({ ...value, [locale]: event.target.value })
                }
                className={inputClass}
              />
            )}
          </label>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Actions                                                            */
/* ------------------------------------------------------------------ */

export function Button({
  children,
  variant = "solid",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "solid" | "outline" | "ghost" | "danger";
}) {
  const variants = {
    solid: "bg-ink text-cream hover:bg-terracotta",
    outline: "border border-ink/20 text-ink hover:border-terracotta hover:text-terracotta",
    ghost: "text-ink-2 hover:text-terracotta",
    danger: "border border-terracotta/30 text-terracotta hover:bg-terracotta/10",
  } as const;

  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[0.72rem] font-semibold tracking-[0.12em] uppercase transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]}`}
    >
      {children}
    </button>
  );
}

export function AddButton({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <Button type="button" variant="outline" onClick={onClick}>
      + {children}
    </Button>
  );
}

export function RowActions({
  onUp,
  onDown,
  onRemove,
  disableUp,
  disableDown,
  removeLabel = "Supprimer",
}: {
  onUp: () => void;
  onDown: () => void;
  onRemove: () => void;
  disableUp?: boolean;
  disableDown?: boolean;
  removeLabel?: string;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={onUp}
        disabled={disableUp}
        aria-label="Monter"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 text-ink-2 transition-colors hover:border-terracotta hover:text-terracotta disabled:opacity-30"
      >
        ↑
      </button>
      <button
        type="button"
        onClick={onDown}
        disabled={disableDown}
        aria-label="Descendre"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 text-ink-2 transition-colors hover:border-terracotta hover:text-terracotta disabled:opacity-30"
      >
        ↓
      </button>
      <button
        type="button"
        onClick={onRemove}
        className="rounded-full px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.1em] text-terracotta uppercase transition-colors hover:bg-terracotta/10"
      >
        {removeLabel}
      </button>
    </div>
  );
}

export function SaveBar({
  pending,
  status,
  onSave,
  onReset,
  saveLabel = "Enregistrer",
}: {
  pending: boolean;
  status: SaveStatus;
  onSave: () => void;
  onReset?: () => void;
  saveLabel?: string;
}) {
  return (
    <div className="sticky bottom-0 z-20 -mx-1 mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 bg-cream/95 px-1 py-4 backdrop-blur">
      <div aria-live="polite" className="text-[0.85rem]">
        {status && (
          <p className={status.ok ? "text-[#3f6b3f]" : "text-terracotta"}>
            {status.message}
          </p>
        )}
      </div>
      <div className="flex items-center gap-2">
        {onReset && (
          <Button type="button" variant="ghost" onClick={onReset} disabled={pending}>
            Annuler
          </Button>
        )}
        <Button type="button" onClick={onSave} disabled={pending}>
          {pending ? "Enregistrement…" : saveLabel}
        </Button>
      </div>
    </div>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-[0.3rem] border border-dashed border-ink/15 px-5 py-8 text-center text-[0.875rem] text-ink-3">
      {children}
    </p>
  );
}
