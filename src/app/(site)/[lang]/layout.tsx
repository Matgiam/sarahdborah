import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Fraunces, Manrope } from "next/font/google";
import "../../globals.css";

import { locales, isLocale, type Locale } from "@/lib/i18n";
import { getSiteContent } from "@/lib/cms";
import { siteUrl } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import InlineEditProvider from "@/components/inline/InlineEditProvider";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

/*
 * The content lives in Supabase. Revalidate the prerendered pages regularly
 * so edits made outside the deployed admin (e.g. from local development) also
 * reach production without a redeploy.
 */
export const revalidate = 300;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const content = await getSiteContent();
  const dict = content.dict[lang];

  return {
    ...pageMetadata(lang, "home", dict),
    metadataBase: new URL(siteUrl),
    title: {
      default: dict.meta.home.title,
      template: `%s — ${content.artist.name}`,
    },
    applicationName: content.artist.name,
    authors: [{ name: content.artist.name, url: siteUrl }],
    creator: content.artist.name,
    publisher: content.artist.name,
    category: "music",
    keywords:
      lang === "fr"
        ? ["Sarah Dborah", "louange", "adoration", "gospel", "musique chrétienne", "chant chrétien", "Alléluia", "Halleluyah"]
        : ["Sarah Dborah", "worship", "praise", "gospel", "Christian music", "Christian artist", "Hallelujah"],
    // Stops iOS Safari turning dates and venue numbers into tel: links.
    formatDetection: { telephone: false, address: false, email: false },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const locale = lang as Locale;
  const content = await getSiteContent();
  const dict = content.dict[locale];

  return (
    <html
      lang={locale}
      className={`${fraunces.variable} ${manrope.variable} antialiased`}
    >
      <head>
        {/* YouTube poster frames are the only third-party images we load. */}
        <link rel="preconnect" href="https://i.ytimg.com" />
        <link rel="dns-prefetch" href="https://i.ytimg.com" />
        <meta name="theme-color" content="#fbf6ec" />
        {/* Scroll reveals start hidden and are animated in by GSAP.
            Without JavaScript there is nothing to animate them, so show
            everything immediately instead. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <SmoothScroll />
        <InlineEditProvider>
          <Header lang={locale} dict={dict} artist={content.artist} />
          <main id="main">{children}</main>
          <Footer lang={locale} dict={dict} artist={content.artist} />
        </InlineEditProvider>
      </body>
    </html>
  );
}
