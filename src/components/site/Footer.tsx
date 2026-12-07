import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import type { Artist } from "@/lib/content";
import { splitArtistName } from "@/lib/content";

export default function Footer({
  lang,
  dict,
  artist,
}: {
  lang: Locale;
  dict: Dictionary;
  artist: Artist;
}) {
  const year = new Date().getFullYear();
  const brand = splitArtistName(artist.name);

  const nav = [
    { href: `/${lang}`, label: dict.nav.home },
    { href: `/${lang}/bio`, label: dict.nav.bio },
    { href: `/${lang}/music`, label: dict.nav.music },
    { href: `/${lang}/video`, label: dict.nav.video },
    { href: `/${lang}/gallery`, label: dict.nav.gallery },
    { href: `/${lang}/shows`, label: dict.nav.shows },
    { href: `/${lang}/contact`, label: dict.nav.contact },
  ];

  const mails = [
    { label: dict.contact.booking, value: artist.emails.booking },
    { label: dict.contact.press, value: artist.emails.press },
  ].filter((mail, i, all) => all.findIndex((m) => m.value === mail.value) === i);

  return (
    <footer className="grain relative isolate overflow-hidden bg-ink text-cream">
      <div className="shell pt-20 pb-10 sm:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <p className="font-display text-[clamp(2.5rem,7vw,4.5rem)] leading-[0.9] tracking-[-0.04em]">
              {brand.first}
              {brand.last && (
                <>
                  <br />
                  <span className="text-gold-2 italic">{brand.last}</span>
                </>
              )}
            </p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/60">
              {dict.footer.tagline}
            </p>
          </div>

          <nav aria-label={dict.footer.nav}>
            <h2 className="eyebrow text-gold-2">{dict.footer.nav}</h2>
            <ul className="mt-5 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href as never}
                    className="link-underline text-[0.95rem] text-cream/75 transition-colors duration-300 hover:text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-9">
            <div>
              <h2 className="eyebrow text-gold-2">{dict.footer.contact}</h2>
              <ul className="mt-5 space-y-3.5">
                {mails.map((mail) => (
                  <li key={mail.value}>
                    <span className="block text-[0.7rem] tracking-[0.14em] text-cream/40 uppercase">
                      {mail.label}
                    </span>
                    <a
                      href={`mailto:${mail.value}`}
                      className="link-underline text-[0.95rem] text-cream/85"
                    >
                      {mail.value}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="eyebrow text-gold-2">{dict.footer.follow}</h2>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                {artist.social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline text-[0.95rem] text-cream/75"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-cream/10 pt-7 text-[0.72rem] tracking-[0.06em] text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {artist.name}. {dict.footer.rights}
          </p>
          <p className="sm:text-right">{dict.footer.credits}</p>
        </div>
      </div>
    </footer>
  );
}
