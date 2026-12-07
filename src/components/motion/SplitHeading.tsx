"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import {
  gsap,
  SplitText,
  fontsReady,
  useIsomorphicLayoutEffect,
  prefersReducedMotion,
} from "@/lib/gsap";

type SplitHeadingProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  /** Play as soon as it mounts instead of waiting for the scroll position. */
  immediate?: boolean;
  start?: string;
};

/**
 * Line-by-line reveal from behind a mask — the signature move of the site.
 * Re-splits on resize (`autoSplit`) so line breaks always match the layout,
 * and skips straight to the end state once it has already played.
 */
export default function SplitHeading({
  children,
  as: Tag = "h2",
  className,
  delay = 0,
  immediate = false,
  start = "top 88%",
}: SplitHeadingProps) {
  const ref = useRef<HTMLElement>(null);
  const played = useRef(false);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      gsap.set(el, { opacity: 1 });
      return;
    }

    let ctx: gsap.Context | undefined;
    let cancelled = false;

    fontsReady().then(() => {
      if (cancelled || !ref.current) return;

      ctx = gsap.context(() => {
        gsap.set(el, { opacity: 1 });

        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            // Give masked lines a bit of horizontal room so italic glyph
            // overhangs (e.g. a trailing "h") are not clipped by the mask.
            if (self.masks?.length) {
              gsap.set(self.masks, { paddingRight: "0.22em", marginRight: "-0.22em" });
            }
            if (played.current) {
              return gsap.set(self.lines, { yPercent: 0 });
            }
            return gsap.from(self.lines, {
              yPercent: 115,
              duration: 1.15,
              ease: "power4.out",
              stagger: 0.085,
              delay,
              ...(immediate
                ? {}
                : {
                    scrollTrigger: {
                      trigger: el,
                      start,
                      once: true,
                      onEnter: () => {
                        played.current = true;
                      },
                    },
                  }),
              onStart: () => {
                if (immediate) played.current = true;
              },
            });
          },
        });
      }, el);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [delay, immediate, start]);

  return (
    <Tag ref={ref} data-reveal className={className}>
      {children}
    </Tag>
  );
}
