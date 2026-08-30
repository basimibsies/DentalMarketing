import {
  BannerSection,
  CompareSection,
  FaqJsonLd,
  FaqSection,
  FormatsSection,
  HonestSection,
  HowItWorksSection,
  OutcomesSection,
  PageHero,
  PricingSection,
  SecuritySection,
  StatementSection,
} from "@/components/Sections";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { home, pms } from "@/lib/site";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <PageHero
          headline={home.headline}
          accent={home.accent}
          sub={home.sub}
          strip={pms}
        />

        <StatementSection />

        <FormatsSection />

        <HowItWorksSection />

        <OutcomesSection />

        <CompareSection compare={home.compare} />

        <PricingSection pricing={home.pricing} />

        <HonestSection honest={home.honest} />

        <SecuritySection />

        <BannerSection />

        <FaqSection items={home.faq} />
      </main>

      <SiteFooter />

      <FaqJsonLd items={home.faq} />
    </>
  );
}
