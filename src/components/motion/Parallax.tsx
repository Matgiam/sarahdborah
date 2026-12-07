"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect, prefersReducedMotion } from "@/lib/gsap";

type ParallaxImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  /** How far the image drifts inside its frame, in percent of its height. */
  amount?: number;
  priority?: boolean;
  sizes?: string;
};

/**
 * An image that drifts slowly inside a fixed frame as the page scrolls.
 * The inner picture is over-scaled so the frame is never left empty.
 */
export default function ParallaxImage({
  src,
  alt,
  width,
  height,
  className = "",
  amount = 12,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: ParallaxImageProps) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const frameEl = frame.current;
    const innerEl = inner.current;
    if (!frameEl || !innerEl || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        innerEl,
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: "none",
          scrollTrigger: {
            trigger: frameEl,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, frameEl);

    return () => ctx.revert();
  }, [amount]);

  return (
    <div ref={frame} className={`relative overflow-hidden ${className}`}>
      <div ref={inner} className="absolute inset-0 h-[128%] -top-[14%]">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
