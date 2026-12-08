"use client";

import {
  useRef,
  useState,
  type ElementType,
  type MouseEvent,
  type ReactNode,
} from "react";

import type { Path } from "@/lib/admin-utils";
import InlinePopover from "./InlinePopover";
import { useInlineEdit } from "./InlineEditProvider";

type EditableTextProps = {
  path: Path;
  value: string;
  /** Element used for plain text (span, p, h2…). */
  as?: ElementType;
  className?: string;
  /** Long copy gets a textarea in the popover. */
  multiline?: boolean;
  label?: string;
  /** Pass-through for GSAP hooks such as `data-hero`. */
  dataHero?: string;
  /**
   * Optional custom rendering, used to keep a heading's split animation.
   * Receives the current draft value and whether the editor is active.
   */
  children?: ReactNode | ((value: string, editing: boolean) => ReactNode);
};

/**
 * Text that can be edited where it is displayed. Outside edit mode it renders
 * exactly like the original page, so regular visitors see no difference.
 */
export default function EditableText({
  path,
  value,
  as: Tag = "span",
  className,
  multiline = false,
  label = "Texte",
  dataHero,
  children,
}: EditableTextProps) {
  const { editing, valueAt, setValue } = useInlineEdit();
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const anchorRef = useRef<HTMLElement | null>(null);
  const display = valueAt(path, value);

  const rendered =
    typeof children === "function" ? children(display, editing) : children ?? null;

  if (!editing) {
    if (children === undefined) {
      return (
        <Tag className={className} data-hero={dataHero}>
          {display}
        </Tag>
      );
    }
    return <>{rendered}</>;
  }

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        anchorRef.current = node;
      }}
      data-inline-editable
      data-hero={dataHero}
      onClick={(event: MouseEvent<HTMLElement>) => {
        event.preventDefault();
        event.stopPropagation();
        setAnchor(anchorRef.current);
        setOpen(true);
      }}
      className={[
        "relative inline-block cursor-text rounded-[0.12rem] outline-offset-4 transition-shadow hover:outline hover:outline-1 hover:outline-dashed hover:outline-clay/50",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children === undefined ? display : rendered}

      <button
        type="button"
        aria-label={`Modifier : ${label}`}
        title={`Modifier : ${label}`}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setAnchor(anchorRef.current);
          setOpen(true);
        }}
        className="absolute -top-1.5 -right-1.5 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-gold-2 text-ink shadow-[0_2px_8px_rgba(30,22,17,0.25)] transition-transform hover:scale-110"
      >
        <PencilIcon />
      </button>

      {open && (
        <InlinePopover
          anchor={anchor}
          title={label}
          onClose={() => setOpen(false)}
        >
          {multiline ? (
            <textarea
              autoFocus
              rows={5}
              value={display}
              onChange={(event) => setValue(path, event.target.value)}
              className="w-full resize-y rounded-[0.2rem] border border-ink/15 bg-cream px-3 py-2.5 text-[0.9rem] leading-relaxed text-ink focus:border-terracotta focus:outline-none"
            />
          ) : (
            <input
              autoFocus
              value={display}
              onChange={(event) => setValue(path, event.target.value)}
              className="w-full rounded-[0.2rem] border border-ink/15 bg-cream px-3 py-2.5 text-[0.9rem] text-ink focus:border-terracotta focus:outline-none"
            />
          )}
          <p className="mt-2 text-[0.68rem] leading-relaxed text-ink-3">
            La modification est visible sur le site, puis cliquez sur
            « Enregistrer » en bas de la page.
          </p>
        </InlinePopover>
      )}
    </Tag>
  );
}

function PencilIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3 w-3" aria-hidden="true">
      <path
        d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
