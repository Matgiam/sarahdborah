import type { ReactNode } from "react";
import Reveal from "@/components/motion/Reveal";
import SplitHeading from "@/components/motion/SplitHeading";

/** Page banner used at the top of every inner page. */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <header className="shell pt-36 pb-14 sm:pt-44 sm:pb-20">
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <SplitHeading as="h1" className="display-l mt-5 max-w-4xl" immediate delay={0.1}>
        {title}
      </SplitHeading>
      {subtitle && (
        <Reveal delay={0.28}>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-2 sm:text-xl">
            {subtitle}
          </p>
        </Reveal>
      )}
      {children}
    </header>
  );
}

/** Eyebrow + big title pair used to open a section inside a page. */
export function SectionHeading({
  eyebrow,
  title,
  className = "",
}: {
  eyebrow: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <SplitHeading className="display-m mt-4 max-w-2xl">{title}</SplitHeading>
    </div>
  );
}
