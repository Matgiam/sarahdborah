import type { Metadata } from "next";
import Link from "next/link";

import { getSiteContent } from "@/lib/cms";
import { isLocale, type Locale } from "@/lib/i18n";
import TextEditor from "@/components/admin/TextEditor";

export const metadata: Metadata = { title: "Textes du site" };

export default async function AdminTextPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang } = await searchParams;
  const locale: Locale = lang && isLocale(lang) ? lang : "fr";
  const content = await getSiteContent();

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {(["fr", "en"] as const).map((code) => (
          <Link
            key={code}
            href={`/admin/text?lang=${code}`}
            className={`rounded-full px-4 py-2 text-[0.72rem] font-semibold tracking-[0.12em] uppercase transition-colors ${
              code === locale
                ? "bg-ink text-cream"
                : "border border-ink/15 text-ink-2 hover:border-terracotta hover:text-terracotta"
            }`}
          >
            {code === "fr" ? "Français" : "English"}
          </Link>
        ))}
      </div>

      <TextEditor key={locale} locale={locale} initial={content.dict[locale]} />
    </div>
  );
}
