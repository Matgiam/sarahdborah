import { notFound } from "next/navigation";

import { isLocale, type Locale } from "@/lib/i18n";
import { getSiteContent } from "@/lib/cms";
import { featuredReleases, splitShows } from "@/lib/content";

import Hero from "@/components/home/Hero";
import Reveal from "@/components/motion/Reveal";
import ParallaxImage from "@/components/motion/Parallax";
import { SectionHeading } from "@/components/site/Section";
import ReleaseCard from "@/components/site/ReleaseCard";
import VideoCard from "@/components/site/VideoCard";
import ShowRow from "@/components/site/ShowRow";
import { ButtonLink } from "@/components/ui/Button";
import JsonLd from "@/components/seo/JsonLd";
import EditableText from "@/components/inline/EditableText";
import EditableHeading from "@/components/inline/EditableHeading";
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
          {dict.home.facts.map((fact, i) => (
            <div key={fact.label} className="py-7 sm:px-8 sm:py-9 sm:first:pl-0 sm:last:pr-0">
              <EditableText
                path={["dict", locale, "home", "facts", i, "label"]}
                value={fact.label}
                as="dt"
                className="eyebrow"
                label="Libellé du chiffre clé"
              />
              <EditableText
                path={["dict", locale, "home", "facts", i, "value"]}
                value={fact.value}
                as="dd"
                className="font-display mt-2.5 text-xl leading-tight tracking-[-0.02em] sm:text-[1.375rem]"
                label="Valeur du chiffre clé"
              />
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
              editable={{
                srcPath: ["images", "about", "src"],
                widthPath: ["images", "about", "width"],
                heightPath: ["images", "about", "height"],
                altPath: ["images", "about", "alt", locale],
                src: images.about.src,
                width: images.about.width,
                height: images.about.height,
                alt: images.about.alt[locale],
                label: "Image — L'artiste",
              }}
            />
          </div>

          <div className="lg:col-span-7 lg:pt-8">
            <SectionHeading
              eyebrow={dict.home.aboutEyebrow}
              title={dict.home.aboutTitle}
              eyebrowPath={["dict", locale, "home", "aboutEyebrow"]}
              titlePath={["dict", locale, "home", "aboutTitle"]}
            />

            <div className="mt-8 max-w-xl space-y-6">
              {dict.home.aboutBody.map((paragraph, i) => (
                <Reveal key={i} delay={0.1 + i * 0.08}>
                  <EditableText
                    path={["dict", locale, "home", "aboutBody", i]}
                    value={paragraph}
                    as="p"
                    multiline
                    className="text-[1.0625rem] leading-[1.75] text-ink-2 sm:text-lg"
                    label="Texte de présentation"
                  />
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3} className="mt-10">
              <ButtonLink href={`/${locale}/bio`} variant="outline">
                <EditableText
                  path={["dict", locale, "common", "readBio"]}
                  value={dict.common.readBio}
                  label="Bouton Découvrir son histoire"
                />
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---- Pull quote ---------------------------------------------- */}
      <section className="grain relative isolate overflow-hidden bg-cream-2 py-24 sm:py-32">
        <div className="shell">
          <figure className="mx-auto max-w-4xl text-center">
            <EditableHeading
              path={["dict", locale, "home", "quote"]}
              value={dict.home.quote}
              label="Citation"
              as="blockquote"
              className="font-display text-[clamp(1.5rem,3.7vw,2.9rem)] leading-[1.24] tracking-[-0.028em] text-ink italic"
              multiline
              prefix="“"
              suffix="”"
            />
            <Reveal delay={0.25}>
              <EditableText
                path={["dict", locale, "contact", "press"]}
                value={dict.contact.press}
                as="figcaption"
                className="eyebrow mt-8"
                label="Légende de la citation"
              />
            </Reveal>
          </figure>
        </div>
      </section>

      {/* ---- Discography --------------------------------------------- */}
      <section className="shell py-24 sm:py-32 lg:py-40">
        <div className="mb-12 text-center">
          <EditableText
            path={["dict", locale, "home", "musicQuote"]}
            value={dict.home.musicQuote}
            as="p"
            className="font-display text-[clamp(1.35rem,2.5vw,2rem)] italic leading-tight text-ink"
            label="Citation biblique — Musique"
          />
          <EditableText
            path={["dict", locale, "home", "musicQuoteReference"]}
            value={dict.home.musicQuoteReference}
            as="p"
            className="mt-3 text-sm italic text-ink-3"
            label="Référence biblique — Musique"
          />
        </div>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={dict.home.releasesEyebrow}
            title={dict.home.releasesTitle}
            eyebrowPath={["dict", locale, "home", "releasesEyebrow"]}
            titlePath={["dict", locale, "home", "releasesTitle"]}
          />
          <Reveal delay={0.15}>
            <ButtonLink href={`/${locale}/music`} variant="ghost">
              <EditableText
                path={["dict", locale, "common", "seeAll"]}
                value={dict.common.seeAll}
                label="Bouton Tout voir"
              />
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
              index={content.releases.indexOf(release)}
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
              eyebrowPath={["dict", locale, "home", "videoEyebrow"]}
              titlePath={["dict", locale, "home", "videoTitle"]}
            />
            <Reveal delay={0.15}>
              <ButtonLink href={`/${locale}/video`} variant="ghost">
                <EditableText
                  path={["dict", locale, "common", "seeVideos"]}
                  value={dict.common.seeVideos}
                  label="Bouton Voir les vidéos"
                />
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
              <VideoCard
                key={video.id}
                video={video}
                index={content.videos.indexOf(video)}
                lang={locale}
                dict={dict}
              />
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
              eyebrowPath={["dict", locale, "home", "showsEyebrow"]}
              titlePath={["dict", locale, "home", "showsTitle"]}
            />
            <Reveal delay={0.15}>
              <EditableText
                path={["dict", locale, "home", "showsBody"]}
                value={dict.home.showsBody}
                as="p"
                multiline
                className="mt-7 max-w-md text-[1.0625rem] leading-[1.75] text-ink-2"
                label="Texte — Concerts"
              />
            </Reveal>
            <Reveal delay={0.25} className="mt-9">
              <ButtonLink href={`/${locale}/shows`} variant="outline">
                <EditableText
                  path={["dict", locale, "common", "seeDates"]}
                  value={dict.common.seeDates}
                  label="Bouton Voir les dates"
                />
              </ButtonLink>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal as="ul" stagger={0.08} y={26}>
              {nextShows.map((show, i) => (
                <ShowRow
                  key={`${show.venue}-${i}`}
                  show={show}
                  index={content.shows.indexOf(show)}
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
        editable={{
          srcPath: ["images", "liveBand", "src"],
          widthPath: ["images", "liveBand", "width"],
          heightPath: ["images", "liveBand", "height"],
          altPath: ["images", "liveBand", "alt", locale],
          src: images.liveBand.src,
          width: images.liveBand.width,
          height: images.liveBand.height,
          alt: images.liveBand.alt[locale],
          label: "Image — Sur scène",
        }}
      />

      {/* ---- Closing CTA --------------------------------------------- */}
      <section className="shell py-24 text-center sm:py-32 lg:py-40">
        <Reveal>
          <EditableText
            path={["dict", locale, "contact", "eyebrow"]}
            value={dict.contact.eyebrow}
            as="p"
            className="eyebrow"
            label="Surtitre — Nous écrire"
          />
        </Reveal>
        <EditableHeading
          path={["dict", locale, "home", "ctaTitle"]}
          value={dict.home.ctaTitle}
          label="Titre — Nous écrire"
          className="display-l mx-auto mt-5 max-w-3xl"
          multiline
        />
        <Reveal delay={0.2}>
          <EditableText
            path={["dict", locale, "home", "ctaBody"]}
            value={dict.home.ctaBody}
            as="p"
            multiline
            className="mx-auto mt-7 max-w-md text-[1.0625rem] leading-relaxed text-ink-2"
            label="Texte — Nous écrire"
          />
        </Reveal>
        <Reveal delay={0.3} className="mt-10">
          <ButtonLink href={`/${locale}/contact`}>
            <EditableText
              path={["dict", locale, "home", "ctaAction"]}
              value={dict.home.ctaAction}
              label="Bouton Nous écrire"
            />
          </ButtonLink>
        </Reveal>
        <Reveal delay={0.4}>
          <p className="mt-8 text-sm text-ink-3">
            {locale === "fr"
              ? "Via le formulaire de contact sécurisé"
              : "Via the secure contact form"}
          </p>
        </Reveal>
      </section>
    </>
  );
}
