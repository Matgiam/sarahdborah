import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLocale, type Locale } from "@/lib/i18n";
import { getSiteContent } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import { eventSchemas, breadcrumbSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import { splitShows } from "@/lib/content";

import Reveal from "@/components/motion/Reveal";
import ParallaxImage from "@/components/motion/Parallax";
import { PageHeader } from "@/components/site/Section";
import ShowRow from "@/components/site/ShowRow";
import { ButtonLink } from "@/components/ui/Button";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const content = await getSiteContent();
  return pageMetadata(lang, "shows", content.dict[lang]);
}

export default async function ShowsPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const locale = lang as Locale;
  const content = await getSiteContent();
  const dict = content.dict[locale];
  const { artist, images } = content;
  const { upcoming, past } = splitShows(content.shows);

  return (
    <>
      <JsonLd
        nodes={[
          ...eventSchemas(locale, content),
          breadcrumbSchema(locale, "shows", dict.nav.shows, content),
        ]}
      />

      <PageHeader eyebrow={dict.shows.eyebrow} title={dict.shows.title} />

      {/* ---- Upcoming ------------------------------------------------ */}
      <section className="shell pb-20 sm:pb-28">
        <Reveal>
          <h2 className="eyebrow">{dict.shows.upcoming}</h2>
        </Reveal>

        {upcoming.length > 0 ? (
          <Reveal as="ul" stagger={0.07} y={26} className="mt-8">
            {upcoming.map((show, i) => (
              <ShowRow key={`${show.venue}-${i}`} show={show} lang={locale} />
            ))}
          </Reveal>
        ) : (
          <Reveal delay={0.1}>
            <div className="grain mt-8 overflow-hidden rounded-[0.35rem] border border-ink/10 bg-cream-2 px-8 py-14 sm:px-14 sm:py-20">
              <p className="font-display max-w-lg text-[clamp(1.5rem,3.2vw,2.25rem)] leading-[1.2] tracking-[-0.03em]">
                {dict.shows.none}
              </p>
              <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-ink-2">
                {dict.shows.noneBody}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <ButtonLink href={`/${locale}/contact`}>
                  {dict.shows.noneAction}
                </ButtonLink>
                <a
                  href={`mailto:${artist.emails.booking}`}
                  className="link-underline text-sm text-ink-2"
                >
                  {artist.emails.booking}
                </a>
              </div>
            </div>
          </Reveal>
        )}
      </section>

      {/* ---- Stage photo --------------------------------------------- */}
      <ParallaxImage
        src={images.shows.src}
        alt={images.shows.alt[locale]}
        width={images.shows.width}
        height={images.shows.height}
        amount={10}
        sizes="100vw"
        className="h-[46vh] w-full sm:h-[60vh]"
      />

      {/* ---- Archive ------------------------------------------------- */}
      <section className="shell py-24 sm:py-32 lg:py-40">
        <Reveal>
          <h2 className="eyebrow">{dict.shows.past}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-ink-3">
            {dict.shows.archiveNote}
          </p>
        </Reveal>

        <Reveal as="ul" stagger={0.045} y={22} className="mt-10">
          {past.map((show, i) => (
            <ShowRow key={`${show.venue}-${i}`} show={show} lang={locale} muted />
          ))}
        </Reveal>
      </section>
    </>
  );
}
