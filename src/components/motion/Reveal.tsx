"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useIsomorphicLayoutEffect, prefersReducedMotion } from "@/lib/gsap";
import { useInlineEdit } from "@/components/inline/InlineEditProvider";

type RevealProps = {
  children: ReactNode;
  /** Render as something other than a div (section, ul, figure…). */
  as?: ElementType;
  className?: string;
  /** Seconds to wait once the element enters the viewport. */
  delay?: number;
  /** Travel distance in pixels. Negative values come from above. */
  y?: number;
  /** Animate direct children one after another instead of the wrapper. */
  stagger?: number;
  /** Fraction of the viewport height at which the reveal fires. */
  start?: string;
};

/**
 * Fade-and-rise on scroll. The wrapper is hidden by CSS only while JS is
 * running (`html.js [data-reveal]`), so content stays visible if the
 * bundle never arrives.
 */
export default function Reveal({
  children,
  as: Tag = "div",
  className,
  delay = 0,
  y = 34,
  stagger,
  start = "top 85%",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  const { editing } = useInlineEdit();

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (editing || prefersReducedMotion()) {
      gsap.set(el, { opacity: 1, clearProps: "transform" });
      if (stagger !== undefined) {
        gsap.set(Array.from(el.children), { opacity: 1, clearProps: "transform" });
      }
      return;
    }

    const ctx = gsap.context(() => {
      const targets =
        stagger !== undefined ? Array.from(el.children) : [el];

      if (stagger !== undefined) gsap.set(el, { opacity: 1 });

      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 1.05,
          delay,
          stagger: stagger ?? 0,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start, once: true },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [delay, y, stagger, start, editing]);

  return (
    <Tag ref={ref} data-reveal className={className}>
      {children}
    </Tag>
  );
}
