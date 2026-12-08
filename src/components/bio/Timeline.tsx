"use client";

import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect, prefersReducedMotion } from "@/lib/gsap";
import type { Locale } from "@/lib/i18n";
import type { Milestone } from "@/lib/content";
import EditableText from "@/components/inline/EditableText";

/** Vertical career timeline whose spine draws itself as you scroll past. */
export default function Timeline({
  items,
  lang,
}: {
  items: Milestone[];
  lang: Locale;
}) {
  const root = useRef<HTMLOListElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-spine]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: el,
            start: "top 70%",
            end: "bottom 75%",
            scrub: 0.5,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>("[data-milestone]").forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: item, start: "top 84%", once: true },
          },
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ol ref={root} className="relative">
      {/* Spine — hidden on small screens where the layout is a simple stack. */}
      <span
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[calc(8.5rem-0.5px)] hidden w-px bg-ink/10 sm:block"
      />
      <span
        data-spine
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[calc(8.5rem-0.5px)] hidden w-px origin-top bg-terracotta sm:block"
      />

      {items.map((item, i) => (
        <li
          key={`${item.year}-${i}`}
          data-milestone
          className="relative grid gap-y-3 pb-14 last:pb-0 sm:grid-cols-[6rem_1fr] sm:gap-x-10"
        >
          <div className="sm:pt-1 sm:text-right">
            <span className="font-display text-2xl leading-none tracking-[-0.02em] text-terracotta sm:text-[1.75rem]">
              <EditableText
                path={["timeline", i, "year"]}
                value={item.year}
                label="Année du moment clé"
              />
            </span>
          </div>

          <div className="relative sm:pl-10">
            <span
              aria-hidden="true"
              className="absolute top-2.5 -left-[0.3125rem] hidden h-2.5 w-2.5 rounded-full bg-cream ring-1 ring-terracotta sm:block"
            />
            <EditableText
              path={["timeline", i, "title", lang]}
              value={item.title[lang]}
              as="h3"
              className="font-display text-xl leading-tight sm:text-2xl"
              label="Titre du moment clé"
            />
            <EditableText
              path={["timeline", i, "body", lang]}
              value={item.body[lang]}
              as="p"
              multiline
              className="mt-3 max-w-2xl text-[1.0625rem] leading-[1.75] text-ink-2"
              label="Texte du moment clé"
            />
          </div>
        </li>
      ))}
    </ol>
  );
}
