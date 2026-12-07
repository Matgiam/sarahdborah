import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import type { Release } from "@/lib/content";

export default function ReleaseCard({
  release,
  lang,
  dict,
  detailed = false,
}: {
  release: Release;
  lang: Locale;
  dict: Dictionary;
  detailed?: boolean;
}) {
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-square w-full overflow-hidden rounded-[0.25rem] bg-cream-2 shadow-[0_1px_2px_rgba(30,22,17,0.06)] ring-1 ring-ink/8 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
        <Image
          src={release.cover}
          alt={`${release.title} — ${release.kind[lang]}, ${release.year}`}
          width={release.coverSize}
          height={release.coverSize}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="h-full w-full object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-6">
        <p className="eyebrow">{release.kind[lang]}</p>
        <h3 className="font-display mt-2 text-2xl leading-tight">
          {release.title}
          <span className="ml-2.5 align-middle text-sm text-ink-3">
            {release.year}
          </span>
        </h3>

        <p
          className={`mt-3 leading-relaxed text-ink-2 ${
            detailed ? "text-[0.975rem]" : "line-clamp-3 text-[0.925rem]"
          }`}
        >
          {release.blurb[lang]}
        </p>

        {detailed && release.tracks && (
          <div className="mt-5">
            <p className="eyebrow">{dict.music.tracksLabel}</p>
            <ul className="mt-2.5 space-y-1">
              {release.tracks.map((track) => (
                <li
                  key={track}
                  className="flex items-baseline gap-2.5 text-[0.925rem] text-ink-2"
                >
                  <span className="h-1 w-1 shrink-0 translate-y-[-0.2em] rounded-full bg-gold" />
                  {track}
                </li>
              ))}
            </ul>
          </div>
        )}

        {release.audio && (
          <audio
            controls
            preload="none"
            src={release.audio}
            className="mt-5 w-full"
          >
            {release.title}
          </audio>
        )}

        {release.link ? (
          <a
            href={release.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-[0.72rem] font-semibold tracking-[0.16em] text-clay uppercase transition-colors duration-300 hover:text-terracotta"
          >
            {dict.common.listenOn}
            <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden="true">
              <path
                d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        ) : (
          <p className="mt-5 text-[0.72rem] font-semibold tracking-[0.16em] text-ink-3 uppercase">
            {dict.music.noLink}
          </p>
        )}
      </div>
    </article>
  );
}
