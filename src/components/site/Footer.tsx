import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import type { Artist } from "@/lib/content";
import EditableText from "@/components/inline/EditableText";
import EditableArtistName from "@/components/inline/EditableArtistName";
import type { Path } from "@/lib/admin-utils";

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

  const nav: { href: string; label: string; path: Path }[] = [
    { href: `/${lang}`, label: dict.nav.home, path: ["dict", lang, "nav", "home"] },
    { href: `/${lang}/bio`, label: dict.nav.bio, path: ["dict", lang, "nav", "bio"] },
    { href: `/${lang}/music`, label: dict.nav.music, path: ["dict", lang, "nav", "music"] },
    { href: `/${lang}/video`, label: dict.nav.video, path: ["dict", lang, "nav", "video"] },
    { href: `/${lang}/gallery`, label: dict.nav.gallery, path: ["dict", lang, "nav", "gallery"] },
    { href: `/${lang}/shows`, label: dict.nav.shows, path: ["dict", lang, "nav", "shows"] },
    { href: `/${lang}/contact`, label: dict.nav.contact, path: ["dict", lang, "nav", "contact"] },
  ];

  const mails = [
    {
      label: dict.contact.booking,
      labelPath: ["dict", lang, "contact", "booking"] as Path,
      valuePath: ["artist", "emails", "booking"] as Path,
      value: artist.emails.booking,
    },
    {
      label: dict.contact.press,
      labelPath: ["dict", lang, "contact", "press"] as Path,
      valuePath: ["artist", "emails", "press"] as Path,
      value: artist.emails.press,
    },
  ].filter((mail, i, all) => all.findIndex((m) => m.value === mail.value) === i);

  return (
    <footer className="grain relative isolate overflow-hidden bg-ink text-cream">
      <div className="shell pt-20 pb-10 sm:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <p className="font-display text-[clamp(2.5rem,7vw,4.5rem)] leading-[0.9] tracking-[-0.04em]">
              <EditableArtistName value={artist.name} />
            </p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/60">
              <EditableText
                path={["dict", lang, "footer", "tagline"]}
                value={dict.footer.tagline}
                label="Accroche du pied de page"
                multiline
              />
            </p>
          </div>

          <nav aria-label={dict.footer.nav}>
            <EditableText
              path={["dict", lang, "footer", "nav"]}
              value={dict.footer.nav}
              as="h2"
              className="eyebrow text-gold-2"
              label="Titre navigation"
            />
            <ul className="mt-5 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href as never}
                    className="link-underline text-[0.95rem] text-cream/75 transition-colors duration-300 hover:text-cream"
                  >
                    <EditableText
                      path={item.path}
                      value={item.label}
                      label="Lien de navigation"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-9">
            <div>
              <EditableText
                path={["dict", lang, "footer", "contact"]}
                value={dict.footer.contact}
                as="h2"
                className="eyebrow text-gold-2"
                label="Titre contact"
              />
              <ul className="mt-5 space-y-3.5">
                {mails.map((mail) => (
                  <li key={mail.value}>
                    <EditableText
                      path={mail.labelPath}
                      value={mail.label}
                      as="span"
                      className="block text-[0.7rem] tracking-[0.14em] text-cream/40 uppercase"
                      label="Libellé contact"
                    />
                    <a
                      href={`mailto:${mail.value}`}
                      className="link-underline text-[0.95rem] text-cream/85"
                    >
                      <EditableText
                        path={mail.valuePath}
                        value={mail.value}
                        label="Email de contact"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <EditableText
                path={["dict", lang, "footer", "follow"]}
                value={dict.footer.follow}
                as="h2"
                className="eyebrow text-gold-2"
                label="Titre réseaux"
              />
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                {artist.social.map((s, i) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline text-[0.95rem] text-cream/75"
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
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-cream/10 pt-7 text-[0.72rem] tracking-[0.06em] text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {artist.name}. <EditableText
              path={["dict", lang, "footer", "rights"]}
              value={dict.footer.rights}
              label="Mention des droits"
            />
          </p>
          <p className="sm:text-right">
            <EditableText
              path={["dict", lang, "footer", "credits"]}
              value={dict.footer.credits}
              label="Crédits"
            />
          </p>
        </div>
      </div>
    </footer>
  );
}
