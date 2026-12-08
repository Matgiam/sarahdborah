"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";

import { ImageUpload } from "@/components/admin/upload";
import type { Path } from "@/lib/admin-utils";
import InlinePopover from "./InlinePopover";
import { useInlineEdit } from "./InlineEditProvider";

export type EditableImageData = {
  srcPath: Path;
  widthPath?: Path;
  heightPath?: Path;
  altPath?: Path;
  creditPath?: Path;
  src: string;
  width: number;
  height: number;
  alt: string;
  credit?: string;
  label?: string;
};

type EditableImageProps = EditableImageData & {
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  className?: string;
  wrapperClassName?: string;
};

/** Image you can replace directly on the page, with its alt text. */
export default function EditableImage({
  sizes,
  priority,
  fill,
  className,
  wrapperClassName,
  ...data
}: EditableImageProps) {
  const { editing, valueAt } = useInlineEdit();
  const src = valueAt(data.srcPath, data.src);
  const width = data.widthPath
    ? valueAt(data.widthPath, data.width)
    : data.width;
  const height = data.heightPath
    ? valueAt(data.heightPath, data.height)
    : data.height;
  const alt = data.altPath ? valueAt(data.altPath, data.alt) : data.alt;

  const image = fill ? (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
    />
  ) : (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );

  if (!editing) return image;

  return (
    <span
      className={["relative block", wrapperClassName ?? ""]
        .filter(Boolean)
        .join(" ")}
    >
      {image}
      <ImageEditTrigger {...data} />
    </span>
  );
}

/** Adds an edit button over an image rendered by another component. */
export function EditableImageOverlay({
  children,
  className,
  ...data
}: EditableImageData & { children: ReactNode; className?: string }) {
  return (
    <span
      className={["relative block", className ?? ""].filter(Boolean).join(" ")}
    >
      {children}
      <ImageEditTrigger {...data} />
    </span>
  );
}

export function ImageEditTrigger(data: EditableImageData) {
  const { editing, valueAt, setValue } = useInlineEdit();
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
  const anchorRef = useRef<HTMLButtonElement>(null);

  if (!editing) return null;

  const src = valueAt(data.srcPath, data.src);
  const alt = data.altPath ? valueAt(data.altPath, data.alt) : data.alt;
  const credit = data.creditPath
    ? valueAt(data.creditPath, data.credit ?? "")
    : "";

  return (
    <>
      <button
        ref={anchorRef}
        type="button"
        aria-label={`Modifier l'image : ${data.label ?? "image"}`}
        title={`Modifier l'image : ${data.label ?? "image"}`}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setAnchor(anchorRef.current);
          setOpen(true);
        }}
        className="absolute top-2 right-2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-gold-2 text-ink shadow-[0_2px_10px_rgba(30,22,17,0.3)] transition-transform hover:scale-110"
      >
        <ImageIcon />
      </button>

      {open && (
        <InlinePopover
          anchor={anchor}
          title={data.label ? `Image — ${data.label}` : "Image"}
          onClose={() => setOpen(false)}
        >
          <ImageUpload
            label="Photo"
            value={src}
            folder="inline"
            onChange={(image) => {
              if (!image.url) return;
              setValue(data.srcPath, image.url);
              if (image.width && data.widthPath) {
                setValue(data.widthPath, image.width);
              }
              if (image.height && data.heightPath) {
                setValue(data.heightPath, image.height);
              }
            }}
          />

          {data.altPath && (
            <label className="mt-4 block">
              <span className="mb-1.5 block text-[0.66rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
                Texte alternatif (accessibilité)
              </span>
              <input
                value={alt}
                onChange={(event) => setValue(data.altPath!, event.target.value)}
                className="w-full rounded-[0.2rem] border border-ink/15 bg-cream px-3 py-2 text-[0.85rem] text-ink focus:border-terracotta focus:outline-none"
              />
            </label>
          )}

          {data.creditPath && (
            <label className="mt-3 block">
              <span className="mb-1.5 block text-[0.66rem] font-semibold tracking-[0.12em] text-ink-3 uppercase">
                Crédit photo
              </span>
              <input
                value={credit}
                onChange={(event) =>
                  setValue(data.creditPath!, event.target.value)
                }
                className="w-full rounded-[0.2rem] border border-ink/15 bg-cream px-3 py-2 text-[0.85rem] text-ink focus:border-terracotta focus:outline-none"
              />
            </label>
          )}
        </InlinePopover>
      )}
    </>
  );
}

function ImageIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        d="M4 5h16v14H4zM4 15l4.5-4.5 4 4L16 11l4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="9" r="1.4" fill="currentColor" />
    </svg>
  );
}
