import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import type { Release } from "@/lib/content";
import EditableText from "@/components/inline/EditableText";
import EditableImage from "@/components/inline/EditableImage";

export default function ReleaseCard({
  release,
  index,
  lang,
  dict,
  detailed = false,
}: {
  release: Release;
  /** Position in `content.releases`, used as the inline edit path. */
  index: number;
  lang: Locale;
  dict: Dictionary;
  detailed?: boolean;
}) {
  const base = ["releases", index] as const;

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-square w-full overflow-hidden rounded-[0.25rem] bg-cream-2 shadow-[0_1px_2px_rgba(30,22,17,0.06)] ring-1 ring-ink/8 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
        <EditableImage
          srcPath={[...base, "cover"]}
          widthPath={[...base, "coverSize"]}
          heightPath={[...base, "coverSize"]}
          src={release.cover}
          width={release.coverSize}
          height={release.coverSize}
          alt={`${release.title} — ${release.kind[lang]}, ${release.year}`}
          label={`Pochette — ${release.title}`}
          wrapperClassName="h-full"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="h-full w-full object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-6">
        <EditableText
          path={[...base, "kind", lang]}
          value={release.kind[lang]}
          as="p"
          className="eyebrow"
          label="Type de sortie"
        />
        <h3 className="font-display mt-2 text-2xl leading-tight">
          <EditableText
            path={[...base, "title"]}
            value={release.title}
            label="Titre de la sortie"
          />
          <span className="ml-2.5 align-middle text-sm text-ink-3">
            <EditableText
              path={[...base, "year"]}
              value={release.year}
              label="Année"
            />
          </span>
        </h3>

        <EditableText
          path={[...base, "blurb", lang]}
          value={release.blurb[lang]}
          as="p"
          multiline
          label="Description de la sortie"
          className={`mt-3 leading-relaxed text-ink-2 ${
            detailed ? "text-[0.975rem]" : "line-clamp-3 text-[0.925rem]"
          }`}
        />

        {detailed && release.tracks && (
          <div className="mt-5">
            <EditableText
              path={["dict", lang, "music", "tracksLabel"]}
              value={dict.music.tracksLabel}
              as="p"
              className="eyebrow"
              label="Libellé des extraits"
            />
            <ul className="mt-2.5 space-y-1">
              {release.tracks.map((track, i) => (
                <li
                  key={`${track}-${i}`}
                  className="flex items-baseline gap-2.5 text-[0.925rem] text-ink-2"
                >
                  <span className="h-1 w-1 shrink-0 translate-y-[-0.2em] rounded-full bg-gold" />
                  <EditableText
                    path={[...base, "tracks", i]}
                    value={track}
                    label="Titre de l'extrait"
                  />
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

        {(() => {
          const platformLinks = [
            { label: "Spotify", href: release.spotifyLink ?? release.link },
            { label: "Apple Music", href: release.appleLink },
            { label: "iTunes", href: release.itunesLink },
          ].filter((item): item is { label: string; href: string } =>
            Boolean(item.href),
          );

          if (platformLinks.length === 0) {
            return (
              <EditableText
                path={["dict", lang, "music", "noLink"]}
                value={dict.music.noLink}
                as="p"
                className="mt-5 text-[0.72rem] font-semibold tracking-[0.16em] text-ink-3 uppercase"
                label="Texte — Bientôt disponible"
              />
            );
          }

          return (
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
              {platformLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[0.72rem] font-semibold tracking-[0.12em] text-clay uppercase transition-colors duration-300 hover:text-terracotta"
                >
                  {item.label}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          );
        })()}
      </div>
    </article>
  );
}
