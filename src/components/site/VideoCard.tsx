"use client";

import Image from "next/image";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import type { Video } from "@/lib/content";
import EditableText from "@/components/inline/EditableText";

/**
 * Click-to-load facade: the YouTube player only mounts once the visitor
 * actually wants it, so no third-party scripts run on first paint.
 */
export default function VideoCard({
  video,
  index,
  lang,
  dict,
  priority = false,
}: {
  video: Video;
  /** Position in `content.videos`, used as the inline edit path. */
  index: number;
  lang: Locale;
  dict: Dictionary;
  priority?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const base = ["videos", index] as const;

  return (
    <figure className="group">
      <div className="relative aspect-video w-full overflow-hidden rounded-[0.25rem] bg-ink">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="absolute inset-0 h-full w-full cursor-pointer"
          >
            <span className="sr-only">
              {dict.common.playVideo} — {video.title}
            </span>
            <Image
              src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
              alt=""
              width={480}
              height={360}
              priority={priority}
              sizes="(max-width: 768px) 100vw, 45vw"
              className="h-full w-full scale-[1.35] object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.42]"
            />
            <span className="absolute inset-0 bg-ink/15 transition-colors duration-500 group-hover:bg-ink/5" />
            <span
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream/95 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 sm:h-20 sm:w-20"
            >
              <svg viewBox="0 0 24 24" className="ml-1 h-5 w-5 fill-ink sm:h-6 sm:w-6">
                <path d="M5 3.5v17l15-8.5z" />
              </svg>
            </span>
          </button>
        )}
      </div>

      <figcaption className="mt-5">
        <EditableText
          path={[...base, "kind", lang]}
          value={video.kind[lang]}
          as="p"
          className="eyebrow"
          label="Type de vidéo"
        />
        <EditableText
          path={[...base, "title"]}
          value={video.title}
          as="h3"
          className="font-display mt-2 text-xl leading-tight sm:text-2xl"
          label="Titre de la vidéo"
        />
      </figcaption>
    </figure>
  );
}
