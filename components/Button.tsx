import type { ReactNode } from "react";

type Variant = "solid" | "ghost" | "light";

const base =
  "inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-[0.95rem] font-semibold " +
  "no-underline transition-colors duration-150";

const variants: Record<Variant, string> = {
  solid: "bg-ink text-white hover:bg-black",
  ghost: "border border-line bg-white text-ink hover:border-ink",
  light: "bg-white text-ink hover:bg-white/90",
};

export function Button({
  href,
  children,
  variant = "solid",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
