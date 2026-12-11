import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLocale, type Locale } from "@/lib/i18n";
import { getSiteContent } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import { artistSchema, breadcrumbSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";

import Reveal from "@/components/motion/Reveal";
import EditableText from "@/components/inline/EditableText";
import { PageHeader, SectionHeading } from "@/components/site/Section";
import ReleaseCard from "@/components/site/ReleaseCard";
import { ButtonLink } from "@/components/ui/Button";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const content = await getSiteContent();
  return pageMetadata(lang, "music", content.dict[lang]);
}

export default async function MusicPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const locale = lang as Locale;
  const content = await getSiteContent();
  const dict = content.dict[locale];
  const { artist, releases } = content;

  return (
    <>
      <JsonLd
        nodes={[
          artistSchema(locale, content),
          breadcrumbSchema(locale, "music", dict.nav.music, content),
        ]}
      />

      <PageHeader
        eyebrow={dict.music.eyebrow}
        title={dict.music.title}
        subtitle={dict.music.subtitle}
        eyebrowPath={["dict", locale, "music", "eyebrow"]}
        titlePath={["dict", locale, "music", "title"]}
        subtitlePath={["dict", locale, "music", "subtitle"]}
      />

      {/* ---- Player -------------------------------------------------- */}
      <section className="grain bg-cream-2 py-20 sm:py-28">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionHeading
                eyebrow={dict.music.listenEyebrow}
                title={dict.music.listenTitle}
                eyebrowPath={["dict", locale, "music", "listenEyebrow"]}
                titlePath={["dict", locale, "music", "listenTitle"]}
              />
              <Reveal delay={0.15}>
                <EditableText
                  path={["dict", locale, "music", "listenBody"]}
                  value={dict.music.listenBody}
                  as="p"
                  multiline
                  className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-ink-2"
                  label="Texte — Écoute"
                />
              </Reveal>
            </div>
            {artist.spotifyArtistId && (
              <Reveal delay={0.2}>
                <ButtonLink
                  href={`https://open.spotify.com/artist/${artist.spotifyArtistId}`}
                  external
                  variant="ghost"
                >
                  <EditableText
                    path={["dict", locale, "music", "openSpotify"]}
                    value={dict.music.openSpotify}
                    label="Bouton Spotify"
                  />
                </ButtonLink>
              </Reveal>
            )}
          </div>

          {artist.spotifyEmbed && (
            <Reveal delay={0.25}>
              <div className="mt-10 overflow-hidden rounded-[0.75rem] shadow-[0_1px_0_rgba(30,22,17,0.08)]">
                <iframe
                  title={`Spotify — ${artist.name}`}
                  src={artist.spotifyEmbed}
                  width="100%"
                  height="420"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="block w-full border-0"
                />
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* ---- Discography --------------------------------------------- */}
      <section className="shell py-24 sm:py-32 lg:py-40">
        <div className="mb-12 text-center">
          <EditableText
            path={["dict", locale, "music", "quote"]}
            value={dict.music.quote}
            as="p"
            className="font-display text-[clamp(1.35rem,2.5vw,2rem)] italic leading-tight text-ink"
            label="Citation biblique — Musique"
          />
          <EditableText
            path={["dict", locale, "music", "quoteReference"]}
            value={dict.music.quoteReference}
            as="p"
            className="mt-3 text-sm italic text-ink-3"
            label="Référence biblique — Musique"
          />
        </div>
        <Reveal
          as="div"
          stagger={0.1}
          y={44}
          className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4"
        >
          {releases.map((release, i) => (
            <ReleaseCard
              key={release.slug}
              release={release}
              index={i}
              lang={locale}
              dict={dict}
              detailed
            />
          ))}
        </Reveal>
      </section>

      <div className="shell pb-24 text-center sm:pb-32">
        <ButtonLink href={`/${locale}/video`} variant="outline">
          <EditableText
            path={["dict", locale, "common", "seeVideos"]}
            value={dict.common.seeVideos}
            label="Bouton Voir les vidéos"
          />
        </ButtonLink>
      </div>
    </>
  );
}
