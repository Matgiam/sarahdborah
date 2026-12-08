"use client";

import type { ReactNode } from "react";
import Reveal from "@/components/motion/Reveal";
import SplitHeading from "@/components/motion/SplitHeading";
import EditableText from "@/components/inline/EditableText";
import EditableHeading from "@/components/inline/EditableHeading";
import type { Path } from "@/lib/admin-utils";

/** Page banner used at the top of every inner page. */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
  eyebrowPath,
  titlePath,
  subtitlePath,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  eyebrowPath?: Path;
  titlePath?: Path;
  subtitlePath?: Path;
  children?: ReactNode;
}) {
  return (
    <header className="shell pt-36 pb-14 sm:pt-44 sm:pb-20">
      <Reveal>
        {eyebrowPath ? (
          <EditableText
            path={eyebrowPath}
            value={eyebrow}
            as="p"
            className="eyebrow"
            label="Surtitre"
          />
        ) : (
          <p className="eyebrow">{eyebrow}</p>
        )}
      </Reveal>

      {titlePath ? (
        <EditableHeading
          path={titlePath}
          value={title}
          label="Titre de la page"
          as="h1"
          className="display-l mt-5 max-w-4xl"
          multiline
          immediate
          delay={0.1}
        />
      ) : (
        <SplitHeading
          as="h1"
          className="display-l mt-5 max-w-4xl"
          immediate
          delay={0.1}
        >
          {title}
        </SplitHeading>
      )}

      {subtitle &&
        (subtitlePath ? (
          <Reveal delay={0.28}>
            <EditableText
              path={subtitlePath}
              value={subtitle}
              as="p"
              multiline
              label="Sous-titre"
              className="mt-7 max-w-xl text-lg leading-relaxed text-ink-2 sm:text-xl"
            />
          </Reveal>
        ) : (
          <Reveal delay={0.28}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-2 sm:text-xl">
              {subtitle}
            </p>
          </Reveal>
        ))}
      {children}
    </header>
  );
}

/** Eyebrow + big title pair used to open a section inside a page. */
export function SectionHeading({
  eyebrow,
  title,
  className = "",
  eyebrowPath,
  titlePath,
}: {
  eyebrow: string;
  title: string;
  className?: string;
  eyebrowPath?: Path;
  titlePath?: Path;
}) {
  return (
    <div className={className}>
      <Reveal>
        {eyebrowPath ? (
          <EditableText
            path={eyebrowPath}
            value={eyebrow}
            as="p"
            className="eyebrow"
            label="Surtitre"
          />
        ) : (
          <p className="eyebrow">{eyebrow}</p>
        )}
      </Reveal>

      {titlePath ? (
        <EditableHeading
          path={titlePath}
          value={title}
          label="Titre de section"
          className="display-m mt-4 max-w-2xl"
          multiline
        />
      ) : (
        <SplitHeading className="display-m mt-4 max-w-2xl">{title}</SplitHeading>
      )}
    </div>
  );
}
