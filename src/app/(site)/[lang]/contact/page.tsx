import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLocale, type Locale } from "@/lib/i18n";
import { getSiteContent } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import { contactSchema, breadcrumbSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";

import Reveal from "@/components/motion/Reveal";
import ParallaxImage from "@/components/motion/Parallax";
import EditableText from "@/components/inline/EditableText";
import { SectionHeading } from "@/components/site/Section";
import ContactForm from "@/components/contact/ContactForm";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const content = await getSiteContent();
  return pageMetadata(lang, "contact", content.dict[lang]);
}

export default async function ContactPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const locale = lang as Locale;
  const content = await getSiteContent();
  const dict = content.dict[locale];
  const { artist, images } = content;

  return (
    <>
      <JsonLd
        nodes={[
          contactSchema(locale, content),
          breadcrumbSchema(locale, "contact", dict.nav.contact, content),
        ]}
      />

      {/* <PageHeader eyebrow={dict.contact.eyebrow} title={dict.contact.title} subtitle={dict.contact.subtitle} /> */}

      {/* ---- Addresses ----------------------------------------------- */}
      {/* <section className="shell pb-24 sm:pb-32">
        <Reveal as="div" stagger={0.1} y={34} className="grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <a
              key={card.email}
              href={`mailto:${card.email}`}
              className="group grain relative flex flex-col justify-between overflow-hidden rounded-[0.3rem] border border-ink/10 bg-cream-2 p-7 transition-colors duration-500 hover:border-terracotta/40 sm:p-8"
            >
              <div>
                <p className="eyebrow">{card.label}</p>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">{card.body}</p>
              </div>
              <p className="font-display mt-8 text-lg break-all text-ink transition-colors duration-500 group-hover:text-terracotta">{card.email}</p>
            </a>
          ))}
        </Reveal>
      </section> */}

      {/* ---- Form + photo -------------------------------------------- */}
      <section className="grain bg-cream-2 py-24 sm:py-32">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={dict.contact.eyebrow}
              title={dict.contact.form.title}
              eyebrowPath={["dict", locale, "contact", "eyebrow"]}
              titlePath={["dict", locale, "contact", "form", "title"]}
            />
            <Reveal delay={0.12}>
              <EditableText
                path={["dict", locale, "contact", "form", "body"]}
                value={dict.contact.form.body}
                as="p"
                multiline
                className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-ink-3"
                label="Texte — Formulaire"
              />
            </Reveal>
            <Reveal delay={0.2} className="mt-10">
              <ContactForm dict={dict} artist={artist} lang={locale} />
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <ParallaxImage
                src={images.contact.src}
                alt={images.contact.alt[locale]}
                width={images.contact.width}
                height={images.contact.height}
                className="aspect-square w-full rounded-[0.25rem] ring-1 ring-ink/8 lg:sticky lg:top-32"
                sizes="(max-width: 1024px) 100vw, 40vw"
                editable={{
                  srcPath: ["images", "contact", "src"],
                  widthPath: ["images", "contact", "width"],
                  heightPath: ["images", "contact", "height"],
                  altPath: ["images", "contact", "alt", locale],
                  src: images.contact.src,
                  width: images.contact.width,
                  height: images.contact.height,
                  alt: images.contact.alt[locale],
                  label: "Image — Contact",
                }}
              />
            </Reveal>

            <Reveal delay={0.25} className="mt-10">
              <EditableText
                path={["dict", locale, "contact", "followEyebrow"]}
                value={dict.contact.followEyebrow}
                as="p"
                className="eyebrow"
                label="Surtitre — Réseaux"
              />
              <ul className="mt-4 space-y-2">
                {artist.social.map((s, i) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline text-[1.0625rem] text-ink-2">
                      <EditableText
                        path={["artist", "social", i, "label"]}
                        value={s.label}
                        label="Nom du réseau"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="shell py-16 sm:py-24">
        <Reveal>
          <div className="grain relative isolate overflow-hidden rounded-[0.3rem] bg-ink px-7 py-9 text-cream sm:px-12 sm:py-14">
            <div className="relative mx-auto max-w-3xl text-center">
              <EditableText
                path={["dict", locale, "contact", "donation", "title"]}
                value={dict.contact.donation.title}
                as="h2"
                className="font-display text-3xl leading-tight text-cream sm:text-5xl"
                label="Soutenir le ministère"
              />
              <EditableText
                path={["dict", locale, "contact", "donation", "body"]}
                value={dict.contact.donation.body}
                as="p"
                className="mx-auto mt-4 max-w-l text-base leading-relaxed text-cream/75"
                label="Texte — Soutenir le ministère"
              />
              {artist.donationUrl ? (
                <a
                  href={artist.donationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center rounded-full border border-gold-2 bg-gold-2 px-7 py-2.5 text-xl font-semibold text-ink transition-colors hover:border-gold hover:bg-gold sm:text-3xl"
                >
                  <EditableText
                    path={["dict", locale, "contact", "donation", "action"]}
                    value={dict.contact.donation.action}
                    label="Faire un don"
                  />
                </a>
              ) : null}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
