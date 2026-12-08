"use client";

import { createPortal } from "react-dom";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

/** Floating panel used by the inline text and image editors. */
export default function InlinePopover({
  anchor,
  title,
  onClose,
  children,
}: {
  anchor: HTMLElement | null;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const [style] = useState<CSSProperties>(() => positionFor(anchor));

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!anchor) return null;

  return createPortal(
    <div
      style={style}
      role="dialog"
      aria-label={title}
      className="rounded-[0.4rem] border border-ink/15 bg-paper p-4 text-ink shadow-[0_24px_70px_rgba(30,22,17,0.28)]"
    >
      <div className="mb-3 flex items-center justify-between gap-4">
        <p className="text-[0.68rem] font-semibold tracking-[0.12em] text-clay uppercase">
          {title}
        </p>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onClose();
          }}
          className="rounded-full px-2.5 py-1 text-[0.66rem] font-semibold tracking-[0.1em] text-ink-3 uppercase transition-colors hover:text-terracotta"
        >
          Terminé
        </button>
      </div>
      {children}
    </div>,
    document.body,
  );
}

function positionFor(anchor: HTMLElement | null): CSSProperties {
  const width = Math.min(360, window.innerWidth - 24);

  if (!anchor) {
    return {
      position: "fixed",
      top: 16,
      left: 16,
      width,
      zIndex: 300,
    };
  }

  const rect = anchor.getBoundingClientRect();
  const left = Math.max(12, Math.min(rect.left, window.innerWidth - width - 12));
  const top = Math.max(12, Math.min(rect.bottom + 8, window.innerHeight - 190));

  return {
    position: "fixed",
    top,
    left,
    width,
    zIndex: 300,
  };
}
