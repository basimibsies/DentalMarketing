import type { ReactNode } from "react";

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`text-[0.72rem] font-medium uppercase tracking-[0.14em] ${className || "text-muted"}`}
    >
      {children}
    </p>
  );
}
