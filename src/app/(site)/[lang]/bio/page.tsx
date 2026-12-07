import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLocale, type Locale } from "@/lib/i18n";
import { getSiteContent } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import { artistSchema, breadcrumbSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";

import Reveal from "@/components/motion/Reveal";
import ParallaxImage from "@/components/motion/Parallax";
import { PageHeader, SectionHeading } from "@/components/site/Section";
import Timeline from "@/components/bio/Timeline";
import { ButtonLink } from "@/components/ui/Button";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const content = await getSiteContent();
  return pageMetadata(lang, "bio", content.dict[lang]);
}

export default async function BioPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const locale = lang as Locale;
  const content = await getSiteContent();
  const dict = content.dict[locale];
  const { artist, images, timeline, influences } = content;

  return (
    <>
      <JsonLd
        nodes={[
          artistSchema(locale, content),
          breadcrumbSchema(locale, "bio", dict.nav.bio, content),
        ]}
      />

      <PageHeader
        eyebrow={dict.bio.eyebrow}
        title={dict.bio.title}
        subtitle={dict.bio.subtitle}
      />

      {/* ---- Opening ------------------------------------------------- */}
      <section className="shell pb-24 sm:pb-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="max-w-2xl space-y-7">
              {dict.bio.intro.map((paragraph, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <p
                    className={
                      i === 0
                        ? "font-display text-[clamp(1.35rem,2.4vw,1.85rem)] leading-[1.45] text-ink"
                        : "text-[1.0625rem] leading-[1.8] text-ink-2 sm:text-lg"
                    }
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <figure>
                <ParallaxImage
                  src={images.bio.src}
                  alt={images.bio.alt[locale]}
                  width={images.bio.width}
                  height={images.bio.height}
                  className="aspect-square w-full rounded-[0.25rem] ring-1 ring-ink/8"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---- Timeline ------------------------------------------------ */}
      {timeline.length > 0 && (
        <section className="grain bg-cream-2 py-24 sm:py-32 lg:py-40">
          <div className="shell">
            <SectionHeading
              eyebrow={dict.bio.timelineEyebrow}
              title={dict.bio.timelineTitle}
              className="mb-16"
            />
            <Timeline items={timeline} lang={locale} />
          </div>
        </section>
      )}

      {/* ---- Influences ---------------------------------------------- */}
      <section className="shell py-24 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={dict.bio.influencesEyebrow}
              title={dict.bio.influencesTitle}
            />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-md text-[1.0625rem] leading-[1.75] text-ink-2">
                {dict.bio.influencesBody}
              </p>
            </Reveal>
          </div>

          <Reveal as="ul" stagger={0.07} y={22} className="lg:col-span-7">
            {influences.map((name) => (
              <li
                key={name}
                className="font-display border-t border-ink/10 py-5 text-[clamp(1.5rem,3vw,2.25rem)] leading-none tracking-[-0.03em] text-ink italic last:border-b"
              >
                {name}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---- Press kit ----------------------------------------------- */}
      <section className="shell pb-24 sm:pb-32 lg:pb-40">
        <div className="grain relative overflow-hidden rounded-[0.35rem] bg-ink px-8 py-16 text-cream sm:px-14 sm:py-20">
          <div className="max-w-xl">
            <Reveal>
              <p className="eyebrow text-gold-2">{dict.bio.pressEyebrow}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display-m mt-4">{dict.bio.pressTitle}</h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-[1.0625rem] leading-relaxed text-cream/70">
                {dict.bio.pressBody}
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-9">
              <a
                href={`mailto:${artist.emails.press}`}
                className="group inline-flex items-center gap-2.5 rounded-full bg-cream px-8 py-4 text-[0.8125rem] font-semibold tracking-[0.16em] text-ink uppercase transition-colors duration-500 hover:bg-gold-2"
              >
                {dict.bio.pressAction}
                <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden="true">
                  <path
                    d="M2 8h11M9 3.5 13.5 8 9 12.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="shell pb-24 text-center sm:pb-32">
        <ButtonLink href={`/${locale}/music`} variant="outline">
          {dict.common.listen}
        </ButtonLink>
      </div>
    </>
  );
}
