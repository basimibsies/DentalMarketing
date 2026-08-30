import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "white" | "ghost" | "outline";
type Size = "md" | "lg";

/**
 * Pill buttons, four voices:
 *  - primary: the indigo CTA, works on light and dark surfaces
 *  - white: white pill with indigo text, for the hero and indigo banner
 *  - ghost: translucent pill for dark surfaces, secondary actions
 *  - outline: hairline pill for light surfaces, secondary actions
 */
const variants: Record<Variant, string> = {
  primary:
    "bg-purple text-white shadow-sm shadow-purple/25 hover:bg-purple/85 active:bg-purple transition-colors",
  white:
    "bg-white text-purple shadow-sm hover:bg-white/90 transition-colors",
  ghost:
    "bg-white/10 text-white ring-1 ring-inset ring-white/15 hover:bg-white/20 transition-colors",
  outline:
    "bg-transparent text-ink ring-1 ring-inset ring-ink/15 hover:bg-ink/5 transition-colors",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-3 text-[15px]",
  lg: "px-7 py-3.5 text-base",
};

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 ${className}`}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 5l5 5-5 5" />
    </svg>
  );
}

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  /** trailing chevron, for the secondary CTA of a pair */
  arrow?: boolean;
  className?: string;
}) {
  const classes = `group inline-flex items-center justify-center gap-1.5 rounded-full font-medium no-underline duration-200 ${variants[variant]} ${sizes[size]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <Arrow />}
    </>
  );

  // route changes go through Link for client-side nav; hashes and external
  // links stay plain anchors
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className={classes}
    >
      {inner}
    </a>
  );
}
