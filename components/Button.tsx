import type { ReactNode } from "react";

type Variant = "solid" | "ghost" | "light";

const variants: Record<Variant, string> = {
  solid: "btn-solid",
  ghost: "btn-ghost",
  light: "btn-light",
};

export function Button({
  href,
  children,
  variant = "solid",
  arrow = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  /** trailing arrow — for the leading CTA of a section, not every button */
  arrow?: boolean;
  className?: string;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className={`btn group ${variants[variant]} ${className}`}
    >
      {children}
      {arrow && (
        <span
          aria-hidden="true"
          className="transition-transform duration-150 group-hover:translate-x-0.5"
        >
          &rarr;
        </span>
      )}
    </a>
  );
}
