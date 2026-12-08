"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect, prefersReducedMotion } from "@/lib/gsap";
import SplitHeading from "@/components/motion/SplitHeading";
import { ButtonLink } from "@/components/ui/Button";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { splitArtistName, type Artist, type SiteImage } from "@/lib/content";

export default function Hero({
  lang,
  dict,
  artist,
  image,
}: {
  lang: Locale;
  dict: Dictionary;
  artist: Artist;
  image: SiteImage;
}) {
  const root = useRef<HTMLElement>(null);
  const { first, last } = splitArtistName(artist.name);

  useIsomorphicLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      gsap.set(el.querySelectorAll("[data-hero]"), { autoAlpha: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        "[data-hero='eyebrow']",
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.9 },
        0.15,
      )
        .fromTo(
          "[data-hero='portrait']",
          { autoAlpha: 0, scale: 1.04, clipPath: "inset(0% 0% 100% 0%)" },
          {
            autoAlpha: 1,
            scale: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.5,
            ease: "power4.out",
          },
          0.45,
        )
        .fromTo(
          "[data-hero='tagline']",
          { autoAlpha: 0, y: 22 },
          { autoAlpha: 1, y: 0, duration: 1 },
          0.85,
        )
        .fromTo(
          "[data-hero='actions']",
          { autoAlpha: 0, y: 22 },
          { autoAlpha: 1, y: 0, duration: 1 },
          1,
        )
        .fromTo(
          "[data-hero='cue']",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 1 },
          1.25,
        );

      gsap.to("[data-hero='portrait']", {
        yPercent: -7,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-cream">
      <div className="shell flex min-h-[100svh] flex-col justify-center pt-28 pb-20 lg:pt-32">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16 xl:gap-20">
          <div className="relative z-10 lg:col-span-7">
            <p data-hero="eyebrow" className="eyebrow opacity-0">
              {dict.home.eyebrow}
            </p>

            <SplitHeading
              as="h1"
              className="display-xl mt-6 pr-[0.16em]"
              immediate
              delay={0.25}
            >
              {first}
              {last ? (
                <>
                  <br />
                  <span className="ink-warm inline-block pr-[0.24em] italic">
                    {last}
                  </span>
                </>
              ) : null}
            </SplitHeading>

            <p
              data-hero="tagline"
              className="font-display mt-8 max-w-lg text-[clamp(1.25rem,2.1vw,1.75rem)] leading-[1.35] text-ink-2 opacity-0"
            >
              {dict.home.tagline.before}{" "}
              <span className="text-terracotta italic">
                {dict.home.tagline.accent}
              </span>
              {dict.home.tagline.after}
            </p>

            <div
              data-hero="actions"
              className="mt-10 flex flex-wrap items-center gap-3 opacity-0 sm:gap-4"
            >
              <ButtonLink href={`/${lang}/music`}>{dict.common.listen}</ButtonLink>
              <ButtonLink href={`/${lang}/video`} variant="outline">
                {dict.common.watch}
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              data-hero="portrait"
              className="relative mx-auto w-[min(92%,28rem)] bg-cream opacity-0 lg:mr-0 lg:w-full"
            >
              <Image
                src={image.src}
                alt={image.alt[lang]}
                width={image.width}
                height={image.height}
                priority
                sizes="(max-width: 1024px) 92vw, 45vw"
                className="h-auto w-full rounded-[0.35rem] shadow-[0_20px_60px_rgba(30,22,17,0.14)] ring-1 ring-ink/8"
              />
            </div>
          </div>
        </div>
      </div>

      <div
        data-hero="cue"
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 opacity-0 lg:flex"
      >
        <span className="text-[0.62rem] font-semibold tracking-[0.24em] text-ink-3 uppercase">
          {dict.common.scroll}
        </span>
        <span className="relative block h-12 w-px overflow-hidden bg-ink/12">
          <span className="absolute inset-x-0 top-0 block h-1/2 animate-[cue_2.2s_ease-in-out_infinite] bg-terracotta" />
        </span>
      </div>

      <style>{`@keyframes cue { 0% { transform: translateY(-100%) } 60%,100% { transform: translateY(200%) } }`}</style>
    </section>
  );
}
