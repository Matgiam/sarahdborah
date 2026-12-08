"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useIsomorphicLayoutEffect, prefersReducedMotion } from "@/lib/gsap";
import { lockScroll } from "@/lib/scroll-lock";
import { ImageEditTrigger } from "@/components/inline/EditableImage";
import { useInlineEdit } from "@/components/inline/InlineEditProvider";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import type { Photo } from "@/lib/content";

export default function Gallery({
  photos,
  lang,
  dict,
}: {
  photos: Photo[];
  lang: Locale;
  dict: Dictionary;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const lightbox = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const { editing, valueAt } = useInlineEdit();

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setOpenIndex((current) =>
        current === null
          ? null
          : (current + delta + photos.length) % photos.length,
      ),
    [photos.length],
  );

  /* Staggered entrance for the grid */
  useIsomorphicLayoutEffect(() => {
    const el = grid.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-photo]").forEach((figure, i) => {
        gsap.fromTo(
          figure,
          { opacity: 0, y: 46 },
          {
            opacity: 1,
            y: 0,
            duration: 1.05,
            ease: "power3.out",
            delay: (i % 3) * 0.07,
            scrollTrigger: { trigger: figure, start: "top 88%", once: true },
          },
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  /* Lightbox: keyboard, scroll lock, entrance */
  useEffect(() => {
    const isOpen = openIndex !== null;
    lockScroll(isOpen);
    if (!isOpen) return;

    closeButton.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, close, step]);

  useEffect(() => () => lockScroll(false), []);

  useIsomorphicLayoutEffect(() => {
    const el = lightbox.current;
    if (!el || openIndex === null || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 });
      gsap.fromTo(
        "[data-lightbox-figure]",
        { scale: 0.94, y: 18 },
        { scale: 1, y: 0, duration: 0.7, ease: "power3.out" },
      );
    }, el);

    return () => ctx.revert();
  }, [openIndex]);

  const active = openIndex === null ? null : photos[openIndex];

  return (
    <>
      <div
        ref={grid}
        className="columns-1 gap-6 [column-fill:_balance] sm:columns-2 lg:columns-3"
      >
        {photos.map((photo, i) => {
          const base = ["photos", i] as const;
          const src = valueAt([...base, "src"], photo.src);
          const alt = valueAt([...base, "alt", lang], photo.alt[lang]);
          const width = valueAt([...base, "width"], photo.width);
          const height = valueAt([...base, "height"], photo.height);
          const credit = valueAt([...base, "credit"], photo.credit ?? "");

          return (
            <figure
              key={`${photo.src}-${i}`}
              data-photo
              className="group relative mb-6 break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => {
                  if (!editing) setOpenIndex(i);
                }}
                className={`relative block w-full overflow-hidden rounded-[0.25rem] bg-cream-2 ${
                  editing ? "cursor-default" : "cursor-zoom-in"
                }`}
              >
                <span className="sr-only">
                  {dict.gallery.open} — {alt}
                </span>
                <Image
                  src={src}
                  alt={alt}
                  width={width}
                  height={height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <span className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/5" />
              </button>

              <ImageEditTrigger
                srcPath={[...base, "src"]}
                widthPath={[...base, "width"]}
                heightPath={[...base, "height"]}
                altPath={[...base, "alt", lang]}
                creditPath={[...base, "credit"]}
                src={src}
                width={width}
                height={height}
                alt={alt}
                credit={credit}
                label="Photo de la galerie"
              />

              {(credit || editing) && (
                <figcaption className="mt-2.5 text-[0.7rem] tracking-[0.06em] text-ink-3">
                  {dict.common.photoCredit}
                  {credit ? ` — ${credit}` : ""}
                </figcaption>
              )}
            </figure>
          );
        })}
      </div>

      {active && (
        <div
          ref={lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={active.alt[lang]}
          className="fixed inset-0 z-[70] flex flex-col bg-ink/96 backdrop-blur-sm"
          onClick={close}
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <span className="text-[0.7rem] font-semibold tracking-[0.18em] text-cream/50 tabular-nums">
              {String(openIndex! + 1).padStart(2, "0")} /{" "}
              {String(photos.length).padStart(2, "0")}
            </span>
            <button
              ref={closeButton}
              type="button"
              onClick={close}
              className="flex h-11 w-11 items-center justify-center rounded-full text-cream transition-colors duration-300 hover:bg-cream/10"
            >
              <span className="sr-only">{dict.gallery.closeLightbox}</span>
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6 6 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <figure
            data-lightbox-figure
            className="flex min-h-0 flex-1 flex-col items-center justify-center px-4 pb-4 sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={active.src}
              alt={active.alt[lang]}
              width={active.width}
              height={active.height}
              sizes="90vw"
              className="max-h-[74vh] w-auto max-w-full rounded-[0.25rem] object-contain"
            />
            <figcaption className="mt-4 max-w-xl text-center text-[0.78rem] leading-relaxed text-cream/55">
              {active.alt[lang]}
              {active.credit && (
                <span className="mt-1 block text-cream/35">{active.credit}</span>
              )}
            </figcaption>
          </figure>

          <div
            className="flex items-center justify-center gap-3 px-5 pb-7 sm:pb-9"
            onClick={(e) => e.stopPropagation()}
          >
            <ArrowButton
              label={dict.gallery.prev}
              onClick={() => step(-1)}
              direction="left"
            />
            <ArrowButton
              label={dict.gallery.next}
              onClick={() => step(1)}
              direction="right"
            />
          </div>
        </div>
      )}
    </>
  );
}

function ArrowButton({
  label,
  onClick,
  direction,
}: {
  label: string;
  onClick: () => void;
  direction: "left" | "right";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors duration-300 hover:border-cream/50 hover:bg-cream/10"
    >
      <span className="sr-only">{label}</span>
      <svg
        viewBox="0 0 16 16"
        className={`h-4 w-4 ${direction === "left" ? "rotate-180" : ""}`}
        aria-hidden="true"
      >
        <path
          d="M2 8h11M9 3.5 13.5 8 9 12.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
