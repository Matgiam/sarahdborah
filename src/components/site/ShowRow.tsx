import type { Locale } from "@/lib/i18n";
import type { Show } from "@/lib/content";

export default function ShowRow({
  show,
  lang,
  muted = false,
}: {
  show: Show;
  lang: Locale;
  muted?: boolean;
}) {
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
        {show.dateLabel[lang]}
      </time>

      <p className="text-[1.0625rem] leading-snug sm:text-lg">
        <span className={muted ? "" : "font-semibold"}>{show.venue}</span>
        {show.venue !== show.city && (
          <span className="text-ink-3"> — {show.city}</span>
        )}
      </p>

      {show.time && (
        <span className="text-sm tracking-[0.06em] text-ink-3 tabular-nums">
          {show.time}
        </span>
      )}
    </li>
  );
}
