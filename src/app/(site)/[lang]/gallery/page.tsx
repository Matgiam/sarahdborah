import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLocale, type Locale } from "@/lib/i18n";
import { getSiteContent } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import { gallerySchema, breadcrumbSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";

import { PageHeader } from "@/components/site/Section";
import Gallery from "@/components/gallery/Gallery";
import EditableText from "@/components/inline/EditableText";
import { ButtonLink } from "@/components/ui/Button";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const content = await getSiteContent();
  return pageMetadata(lang, "gallery", content.dict[lang]);
}

export default async function GalleryPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const locale = lang as Locale;
  const content = await getSiteContent();
  const dict = content.dict[locale];

  return (
    <>
      <JsonLd
        nodes={[
          gallerySchema(locale, content),
          breadcrumbSchema(locale, "gallery", dict.nav.gallery, content),
        ]}
      />

      <PageHeader
        eyebrow={dict.gallery.eyebrow}
        title={dict.gallery.title}
        subtitle={dict.gallery.subtitle}
        eyebrowPath={["dict", locale, "gallery", "eyebrow"]}
        titlePath={["dict", locale, "gallery", "title"]}
        subtitlePath={["dict", locale, "gallery", "subtitle"]}
      />

      <section className="shell pb-24 sm:pb-32 lg:pb-40">
        <Gallery photos={content.photos} lang={locale} dict={dict} />
      </section>

      <div className="shell pb-24 text-center sm:pb-32">
        <ButtonLink href={`/${locale}/contact`} variant="outline">
          <EditableText
            path={["dict", locale, "bio", "pressAction"]}
            value={dict.bio.pressAction}
            label="Bouton — Presse"
          />
        </ButtonLink>
      </div>
    </>
  );
}
