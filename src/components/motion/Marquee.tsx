"use client";

import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect, prefersReducedMotion } from "@/lib/gsap";

type MarqueeProps = {
	items: string[];
	/** Seconds for one full pass. Larger is slower. */
	duration?: number;
	reverse?: boolean;
	className?: string;
};

/**
 * Endless word ribbon. Two identical tracks slide together so the seam
 * never shows, and scroll velocity nudges the speed for a bit of swing.
 */
export default function Marquee({ items, duration = 26, reverse = false, className = "" }: MarqueeProps) {
	const root = useRef<HTMLDivElement>(null);

	useIsomorphicLayoutEffect(() => {
		const el = root.current;
		if (!el || prefersReducedMotion()) return;

		const ctx = gsap.context(() => {
			const tracks = el.querySelectorAll("[data-track]");

			const tween = gsap.to(tracks, {
				xPercent: reverse ? 100 : -100,
				duration,
				ease: "none",
				repeat: -1,
			});

			// Nudge direction and speed with the scroll, then settle back.
			let lastY = window.scrollY;
			const onScroll = () => {
				const delta = window.scrollY - lastY;
				lastY = window.scrollY;
				const boost = gsap.utils.clamp(-4, 4, delta * 0.14);
				gsap.to(tween, {
					timeScale: 1 + Math.abs(boost) * 0.5,
					duration: 0.3,
					overwrite: true,
					onComplete: () => gsap.to(tween, { timeScale: 1, duration: 1.2 }),
				});
			};

			window.addEventListener("scroll", onScroll, { passive: true });
			return () => window.removeEventListener("scroll", onScroll);
		}, el);

		return () => ctx.revert();
	}, [duration, reverse]);

	const track = (
		<div data-track className="flex shrink-0 items-center gap-[0.6em] whitespace-nowrap pr-[0.6em]" aria-hidden="true">
			{items.map((item, i) => (
				<span key={`${item}-${i}`} className="flex items-center gap-[0.6em]">
					<span>{item}</span>
					<Star />
				</span>
			))}
		</div>
	);

	return (
		<div ref={root} className={`flex w-full overflow-hidden select-none ${className}`}>
			{track}
			{track}
			<span className="sr-only">{items.join(", ")}</span>
		</div>
	);
}

function Star() {
	return (
		<svg viewBox="0 0 24 24" className="h-[0.42em] w-[0.42em] shrink-0 fill-current opacity-70" aria-hidden="true">
			<path d="M12 0c.6 6.2 5.2 10.8 12 12-6.8 1.2-11.4 5.8-12 12-.6-6.2-5.2-10.8-12-12C6.8 10.8 11.4 6.2 12 0Z" />
		</svg>
	);
}
