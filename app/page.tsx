import { Close } from "@/components/Close";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <div id="top">
        <SiteHeader />
        <Hero />
      </div>
      <main className="flex-1">
        <Services />
        <Close />
      </main>
      <SiteFooter />
    </>
  );
}
