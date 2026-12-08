import type { Locale } from "@/lib/i18n";
import type { Show } from "@/lib/content";
import EditableText from "@/components/inline/EditableText";

export default function ShowRow({
  show,
  index,
  lang,
  muted = false,
}: {
  show: Show;
  /** Position in `content.shows`, used as the inline edit path. */
  index: number;
  lang: Locale;
  muted?: boolean;
}) {
  const base = ["shows", index] as const;

  return (
    <li
      className={`group grid grid-cols-1 items-baseline gap-x-6 gap-y-1 border-t border-ink/10 py-6 transition-colors duration-500 sm:grid-cols-[13rem_1fr_auto] sm:py-7 ${
        muted ? "text-ink-3" : "text-ink"
      }`}
    >
      <time
        dateTime={show.date ?? undefined}
        className={`font-display text-lg tracking-[-0.01em] sm:text-xl ${
          muted ? "text-ink-3" : "text-terracotta"
        }`}
      >
        <EditableText
          path={[...base, "dateLabel", lang]}
          value={show.dateLabel[lang]}
          label="Date du concert"
        />
      </time>

      <p className="text-[1.0625rem] leading-snug sm:text-lg">
        <EditableText
          path={[...base, "venue"]}
          value={show.venue}
          className={muted ? "" : "font-semibold"}
          label="Lieu du concert"
        />
        {show.venue !== show.city && (
          <span className="text-ink-3">
            {" — "}
            <EditableText
              path={[...base, "city"]}
              value={show.city}
              label="Ville du concert"
            />
          </span>
        )}
      </p>

      {show.time && (
        <span className="text-sm tracking-[0.06em] text-ink-3 tabular-nums">
          <EditableText
            path={[...base, "time"]}
            value={show.time}
            label="Heure du concert"
          />
        </span>
      )}
    </li>
  );
}
