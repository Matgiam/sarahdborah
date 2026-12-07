import Link from "next/link";
import type { ReactNode } from "react";
import Magnetic from "@/components/motion/Magnetic";

type Variant = "solid" | "outline" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 rounded-full text-[0.8125rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

const sizes = "px-7 py-4 sm:px-8";

const variants: Record<Variant, string> = {
  solid: "bg-ink text-cream hover:bg-terracotta",
  outline:
    "border border-ink/20 text-ink hover:border-terracotta hover:text-terracotta",
  ghost: "text-clay hover:text-terracotta px-0 py-2",
};

function Inner({ children }: { children: ReactNode }) {
  return (
    <>
      <span>{children}</span>
      <svg
        viewBox="0 0 16 16"
        className="h-3 w-3 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
        aria-hidden="true"
      >
        <path
          d="M2 8h11M9 3.5 13.5 8 9 12.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "solid",
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
}) {
  const classes = `${base} ${variant === "ghost" ? "" : sizes} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <Magnetic strength={0.22}>
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          <Inner>{children}</Inner>
        </a>
      </Magnetic>
    );
  }

  return (
    <Magnetic strength={0.22}>
      {/* Locale-prefixed paths are assembled at runtime. */}
      <Link href={href as never} className={classes}>
        <Inner>{children}</Inner>
      </Link>
    </Magnetic>
  );
}
