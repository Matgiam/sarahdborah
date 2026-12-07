import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLocale, type Locale } from "@/lib/i18n";
import { getSiteContent } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import { videoSchemas, breadcrumbSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";

import Reveal from "@/components/motion/Reveal";
import { PageHeader } from "@/components/site/Section";
import VideoCard from "@/components/site/VideoCard";
import { ButtonLink } from "@/components/ui/Button";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const content = await getSiteContent();
  return pageMetadata(lang, "video", content.dict[lang]);
}

export default async function VideoPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const locale = lang as Locale;
  const content = await getSiteContent();
  const dict = content.dict[locale];
  const [feature, ...rest] = content.videos;
  const youtube = content.artist.social.find((s) => s.label === "YouTube");

  if (!feature) {
    return (
      <>
        <PageHeader
          eyebrow={dict.video.eyebrow}
          title={dict.video.title}
          subtitle={dict.video.subtitle}
        />
        <section className="shell pb-24 sm:pb-32 lg:pb-40">
          <p className="text-ink-3">{dict.music.noLink}</p>
        </section>
      </>
    );
  }

  return (
    <>
      <JsonLd
        nodes={[
          ...videoSchemas(locale, content),
          breadcrumbSchema(locale, "video", dict.nav.video, content),
        ]}
      />

      <PageHeader
        eyebrow={dict.video.eyebrow}
        title={dict.video.title}
        subtitle={dict.video.subtitle}
      />

      <section className="shell pb-24 sm:pb-32 lg:pb-40">
        <Reveal y={40}>
          <VideoCard video={feature} lang={locale} dict={dict} priority />
        </Reveal>

        <Reveal
          as="div"
          stagger={0.12}
          y={40}
          className="mt-16 grid gap-10 md:grid-cols-2 lg:mt-20"
        >
          {rest.map((video) => (
            <VideoCard key={video.id} video={video} lang={locale} dict={dict} />
          ))}
        </Reveal>

        {youtube && (
          <div className="mt-16 text-center">
            <ButtonLink href={youtube.href} external variant="outline">
              {dict.video.channel}
            </ButtonLink>
          </div>
        )}
      </section>
    </>
  );
}
