"use client";

import type { ElementType } from "react";

import type { Path } from "@/lib/admin-utils";
import SplitHeading from "@/components/motion/SplitHeading";
import EditableText from "./EditableText";

type EditableHeadingProps = {
  path: Path;
  value: string;
  label: string;
  /** Heading tag used for both the plain and split render. */
  as?: ElementType;
  /** Classes applied to the heading itself in both modes. */
  className?: string;
  multiline?: boolean;
  immediate?: boolean;
  delay?: number;
  start?: string;
  /** Characters wrapped around the text, e.g. typographic quotes. */
  prefix?: string;
  suffix?: string;
};

/**
 * Client-side heading that keeps the site's split-line animation while still
 * being editable. Server components cannot pass render functions to client
 * components, so the split/plain switch lives here instead.
 */
export default function EditableHeading({
  path,
  value,
  label,
  as: Tag = "h2",
  className,
  multiline = false,
  immediate = false,
  delay = 0,
  start,
  prefix,
  suffix,
}: EditableHeadingProps) {
  return (
    <EditableText
      path={path}
      value={value}
      as="div"
      label={label}
      multiline={multiline}
    >
      {(text, editing) =>
        editing ? (
          <Tag className={className}>
            {prefix}
            {text}
            {suffix}
          </Tag>
        ) : (
          <SplitHeading
            as={Tag}
            className={className}
            immediate={immediate}
            delay={delay}
            start={start}
          >
            {prefix}
            {text}
            {suffix}
          </SplitHeading>
        )
      }
    </EditableText>
  );
}
