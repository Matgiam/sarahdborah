"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gsap, useIsomorphicLayoutEffect, prefersReducedMotion } from "@/lib/gsap";
import { lockScroll } from "@/lib/scroll-lock";
import { locales, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { splitArtistName, type Artist } from "@/lib/content";
import EditableText from "@/components/inline/EditableText";
import type { Path } from "@/lib/admin-utils";
import { useInlineEdit } from "@/components/inline/InlineEditProvider";
import { signOut } from "@/app/(admin)/admin/actions";

type NavItem = { href: string; label: string; path: Path };

export default function Header({
  lang,
  dict,
  artist,
}: {
  lang: Locale;
  dict: Dictionary;
  artist: Artist;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { canEdit } = useInlineEdit();
  const overlay = useRef<HTMLDivElement>(null);
  const nav: NavItem[] = [
    { href: `/${lang}/bio`, label: dict.nav.bio, path: ["dict", lang, "nav", "bio"] },
    { href: `/${lang}/music`, label: dict.nav.music, path: ["dict", lang, "nav", "music"] },
    { href: `/${lang}/video`, label: dict.nav.video, path: ["dict", lang, "nav", "video"] },
    { href: `/${lang}/gallery`, label: dict.nav.gallery, path: ["dict", lang, "nav", "gallery"] },
    { href: `/${lang}/shows`, label: dict.nav.shows, path: ["dict", lang, "nav", "shows"] },
    { href: `/${lang}/contact`, label: dict.nav.contact, path: ["dict", lang, "nav", "contact"] },
  ];

  /** Same page, other language. */
  const swapLocale = (next: Locale) => {
    const rest = pathname.split("/").slice(2).join("/");
    return `/${next}${rest ? `/${rest}` : ""}`;
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The mobile menu closes itself from its own links, so no effect is needed
  // here (setState inside an effect would trigger an extra render pass).

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => lockScroll(false), []);

  useIsomorphicLayoutEffect(() => {
    const el = overlay.current;
    if (!el || !open) return;

    if (prefersReducedMotion()) {
      gsap.set(el, { autoAlpha: 1 });
      gsap.set(el.querySelectorAll("[data-menu-item]"), { autoAlpha: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap
        .timeline()
        .fromTo(
          el,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.75,
            ease: "power4.inOut",
          },
        )
        .fromTo(
          el.querySelectorAll("[data-menu-item]"),
          { y: 44, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.75, stagger: 0.06 },
          "-=0.42",
        );
    }, el);

    return () => ctx.revert();
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-xs focus:font-semibold focus:tracking-[0.16em] focus:text-cream focus:uppercase"
      >
        {dict.nav.skip}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,box-shadow] duration-500 ${
          scrolled && !open
            ? "bg-cream/80 shadow-[0_1px_0_rgba(30,22,17,0.07)] backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-6 lg:h-24">
          <Link
            href={`/${lang}` as never}
            className="font-display text-[1.0625rem] leading-none tracking-[0.01em] sm:text-xl"
            aria-label={`${artist.name} — ${dict.nav.home}`}
          >
            <EditableText
              path={["artist", "name"]}
              value={artist.name}
              label="Nom de l'artiste"
            >
              {(name) => {
                const brand = splitArtistName(name);
                return (
                  <>
                    <span className="block">{brand.first}</span>
                    {brand.last && (
                      <span className="block text-clay italic">
                        {brand.last}
                      </span>
                    )}
                  </>
                );
              }}
            </EditableText>
          </Link>

          <nav aria-label={dict.nav.menu} className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {nav.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href as never}
                      aria-current={active ? "page" : undefined}
                      className={`relative text-[0.78rem] font-semibold tracking-[0.16em] uppercase transition-colors duration-300 ${
                        active ? "text-terracotta" : "text-ink-2 hover:text-ink"
                      }`}
                    >
                      <EditableText
                        path={item.path}
                        value={item.label}
                        label="Lien de navigation"
                      />
                      <span
                        className={`absolute -bottom-2 left-0 h-px w-full origin-left bg-terracotta transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            {canEdit && (
              <form action={signOut} className="hidden sm:block">
                <button
                  type="submit"
                  className="text-[0.68rem] font-semibold tracking-[0.12em] text-ink-3 uppercase transition-colors hover:text-terracotta"
                >
                  Déconnexion
                </button>
              </form>
            )}
            <LocaleSwitch lang={lang} swapLocale={swapLocale} />

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative z-[60] -mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
            >
              <span className="sr-only">{open ? dict.nav.close : dict.nav.menu}</span>
              <span aria-hidden="true" className="relative block h-3.5 w-6">
                <span
                  className={`absolute left-0 block h-px w-full bg-ink transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    open ? "top-1/2 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-px w-full bg-ink transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    open ? "top-1/2 -rotate-45" : "top-full"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          ref={overlay}
          className="grain fixed inset-0 z-[55] overflow-y-auto bg-cream-2 lg:hidden"
        >
          <div className="shell flex min-h-full flex-col justify-between pt-28 pb-12">
            <nav aria-label={dict.nav.menu}>
              <ul>
                {[
                  {
                    href: `/${lang}`,
                    label: dict.nav.home,
                    path: ["dict", lang, "nav", "home"],
                  },
                  ...nav,
                ].map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href} data-menu-item className="opacity-0">
                      <Link
                        href={item.href as never}
                        onClick={() => setOpen(false)}
                        className={`font-display block border-b border-ink/10 py-4 text-[2rem] leading-none tracking-[-0.03em] sm:text-5xl ${
                          active ? "text-terracotta italic" : "text-ink"
                        }`}
                      >
                        <EditableText
                          path={item.path}
                          value={item.label}
                          label="Lien de navigation"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div data-menu-item className="mt-12 opacity-0">
              <EditableText
                path={["dict", lang, "footer", "follow"]}
                value={dict.footer.follow}
                as="p"
                className="eyebrow mb-4"
                label="Titre réseaux"
              />
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {artist.social.map((s, i) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline text-sm text-ink-2"
                    >
                      <EditableText
                        path={["artist", "social", i, "label"]}
                        value={s.label}
                        label="Nom du réseau"
                      />
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={`mailto:${artist.emails.booking}`}
                className="mt-6 inline-block text-sm text-ink-2"
              >
                <EditableText
                  path={["artist", "emails", "booking"]}
                  value={artist.emails.booking}
                  label="Email de contact"
                />
              </a>
              {canEdit && (
                <form action={signOut} className="mt-8">
                  <button
                    type="submit"
                    className="text-[0.72rem] font-semibold tracking-[0.12em] text-ink-3 uppercase transition-colors hover:text-terracotta"
                  >
                    Déconnexion (admin)
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function LocaleSwitch({
  lang,
  swapLocale,
}: {
  lang: Locale;
  swapLocale: (next: Locale) => string;
}) {
  return (
    <div className="flex items-center gap-1.5 text-[0.7rem] font-semibold tracking-[0.14em] uppercase">
      {locales.map((code, i) => (
        <span key={code} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-ink/25">/</span>}
          {code === lang ? (
            <span className="text-ink" aria-current="true">
              {code}
            </span>
          ) : (
            <Link
              href={swapLocale(code) as never}
              hrefLang={code}
              className="text-ink-3 transition-colors duration-300 hover:text-terracotta"
            >
              {code}
            </Link>
          )}
        </span>
      ))}
    </div>
  );
}
