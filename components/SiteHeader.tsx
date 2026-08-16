import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo";
import { bookingHref, site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="wrap flex items-center justify-between gap-6 py-[22px]">
      <a href="#top" className="flex items-center text-ink no-underline">
        <Logo
          id="logo-header"
          title={`${site.name} — home`}
          className="block h-6 w-auto"
        />
      </a>

      <nav className="flex items-center gap-7 text-[0.94rem]">
        <a
          href="#agents"
          className="hidden text-ink-soft no-underline transition-colors hover:text-ink min-[720px]:inline"
        >
          Meet the agents
        </a>
        <Button href={bookingHref} className="px-4 py-2.5 text-[0.9rem] [--lip:3px]">
          Talk to us
        </Button>
      </nav>
    </header>
  );
}
