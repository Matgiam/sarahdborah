import { notFound } from "next/navigation";

import { isLocale, type Locale } from "@/lib/i18n";
import { getSiteContent } from "@/lib/cms";
import { featuredReleases, splitShows } from "@/lib/content";

import Hero from "@/components/home/Hero";
import Reveal from "@/components/motion/Reveal";
import SplitHeading from "@/components/motion/SplitHeading";
import ParallaxImage from "@/components/motion/Parallax";
import { SectionHeading } from "@/components/site/Section";
import ReleaseCard from "@/components/site/ReleaseCard";
import VideoCard from "@/components/site/VideoCard";
import ShowRow from "@/components/site/ShowRow";
import { ButtonLink } from "@/components/ui/Button";
import JsonLd from "@/components/seo/JsonLd";
import { artistSchema, websiteSchema, eventSchemas } from "@/lib/schema";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const locale = lang as Locale;
  const content = await getSiteContent();
  const dict = content.dict[locale];
  const { artist, images } = content;
  const featured = featuredReleases(content.releases);
  const { upcoming, past } = splitShows(content.shows);
  const nextShows = upcoming.length > 0 ? upcoming.slice(0, 3) : past.slice(0, 3);

  return (
    <>
      <JsonLd
        nodes={[
          artistSchema(locale, content),
          websiteSchema(locale, content),
          ...eventSchemas(locale, content),
        ]}
      />

      <Hero lang={locale} dict={dict} artist={artist} image={images.hero} />

      {/* ---- Fact band ----------------------------------------------- */}
      <div className="border-y border-ink/10">
        <Reveal
          as="dl"
          stagger={0.09}
          y={18}
          className="shell grid divide-y divide-ink/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {dict.home.facts.map((fact) => (
            <div key={fact.label} className="py-7 sm:px-8 sm:py-9 sm:first:pl-0 sm:last:pr-0">
              <dt className="eyebrow">{fact.label}</dt>
              <dd className="font-display mt-2.5 text-xl leading-tight tracking-[-0.02em] sm:text-[1.375rem]">
                {fact.value}
              </dd>
            </div>
          ))}
        </Reveal>
      </div>

      {/* ---- The artist ---------------------------------------------- */}
      <section className="shell py-24 sm:py-32 lg:py-40">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <ParallaxImage
              src={images.about.src}
              alt={images.about.alt[locale]}
              width={images.about.width}
              height={images.about.height}
              className="aspect-square w-full rounded-[0.25rem] ring-1 ring-ink/8 lg:sticky lg:top-32"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>

          <div className="lg:col-span-7 lg:pt-8">
            <SectionHeading
              eyebrow={dict.home.aboutEyebrow}
              title={dict.home.aboutTitle}
            />

            <div className="mt-8 max-w-xl space-y-6">
              {dict.home.aboutBody.map((paragraph, i) => (
                <Reveal key={i} delay={0.1 + i * 0.08}>
                  <p className="text-[1.0625rem] leading-[1.75] text-ink-2 sm:text-lg">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3} className="mt-10">
              <ButtonLink href={`/${locale}/bio`} variant="outline">
                {dict.common.readBio}
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---- Pull quote ---------------------------------------------- */}
      <section className="grain relative isolate overflow-hidden bg-cream-2 py-24 sm:py-32">
        <div className="shell">
          <figure className="mx-auto max-w-4xl text-center">
            <SplitHeading
              as="blockquote"
              className="font-display text-[clamp(1.5rem,3.7vw,2.9rem)] leading-[1.24] tracking-[-0.028em] text-ink italic"
            >
              “{dict.home.quote}”
            </SplitHeading>
            <Reveal delay={0.25}>
              <figcaption className="eyebrow mt-8">
                {locale === "fr" ? "Presse" : "Press"}
              </figcaption>
            </Reveal>
          </figure>
        </div>
      </section>

      {/* ---- Discography --------------------------------------------- */}
      <section className="shell py-24 sm:py-32 lg:py-40">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={dict.home.releasesEyebrow}
            title={dict.home.releasesTitle}
          />
          <Reveal delay={0.15}>
            <ButtonLink href={`/${locale}/music`} variant="ghost">
              {dict.common.seeAll}
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal
          as="div"
          stagger={0.1}
          y={44}
          className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featured.slice(0, 3).map((release) => (
            <ReleaseCard
              key={release.slug}
              release={release}
              lang={locale}
              dict={dict}
            />
          ))}
        </Reveal>
      </section>

      {/* ---- Video --------------------------------------------------- */}
      <section className="grain bg-cream-2 py-24 sm:py-32 lg:py-40">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow={dict.home.videoEyebrow}
              title={dict.home.videoTitle}
            />
            <Reveal delay={0.15}>
              <ButtonLink href={`/${locale}/video`} variant="ghost">
                {dict.common.seeVideos}
              </ButtonLink>
            </Reveal>
          </div>

          <Reveal
            as="div"
            stagger={0.12}
            y={40}
            className="mt-14 grid gap-10 md:grid-cols-2"
          >
            {content.videos.slice(0, 2).map((video) => (
              <VideoCard key={video.id} video={video} lang={locale} dict={dict} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---- Live ---------------------------------------------------- */}
      <section className="shell py-24 sm:py-32 lg:py-40">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={dict.home.showsEyebrow}
              title={dict.home.showsTitle}
            />
            <Reveal delay={0.15}>
              <p className="mt-7 max-w-md text-[1.0625rem] leading-[1.75] text-ink-2">
                {dict.home.showsBody}
              </p>
            </Reveal>
            <Reveal delay={0.25} className="mt-9">
              <ButtonLink href={`/${locale}/shows`} variant="outline">
                {dict.common.seeDates}
              </ButtonLink>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal as="ul" stagger={0.08} y={26}>
              {nextShows.map((show, i) => (
                <ShowRow
                  key={`${show.venue}-${i}`}
                  show={show}
                  lang={locale}
                  muted={upcoming.length === 0}
                />
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---- Live photo band ----------------------------------------- */}
      <ParallaxImage
        src={images.liveBand.src}
        alt={images.liveBand.alt[locale]}
        width={images.liveBand.width}
        height={images.liveBand.height}
        amount={10}
        sizes="100vw"
        className="h-[52vh] w-full sm:h-[68vh]"
      />

      {/* ---- Closing CTA --------------------------------------------- */}
      <section className="shell py-24 text-center sm:py-32 lg:py-40">
        <Reveal>
          <p className="eyebrow">{dict.contact.eyebrow}</p>
        </Reveal>
        <SplitHeading className="display-l mx-auto mt-5 max-w-3xl">
          {dict.home.ctaTitle}
        </SplitHeading>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-7 max-w-md text-[1.0625rem] leading-relaxed text-ink-2">
            {dict.home.ctaBody}
          </p>
        </Reveal>
        <Reveal delay={0.3} className="mt-10">
          <ButtonLink href={`/${locale}/contact`}>{dict.home.ctaAction}</ButtonLink>
        </Reveal>
        <Reveal delay={0.4}>
          <a
            href={`mailto:${artist.emails.booking}`}
            className="link-underline mt-8 inline-block text-sm text-ink-3"
          >
            {artist.emails.booking}
          </a>
        </Reveal>
      </section>
    </>
  );
}
