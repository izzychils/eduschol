import { pageMetadata } from "@/lib/metadata";
import { MarketingNav } from "@/components/marketing/nav";
import { Hero } from "@/components/marketing/hero";
import { Features, Roles, StatsBand, TrustMarquee } from "@/components/marketing/sections";
import { AiSection } from "@/components/marketing/ai-section";
import { ClosingCta, Faq, Footer, Stories } from "@/components/marketing/closing";

export const metadata = pageMetadata({
  title: "Eduschol. The operating system for schools that think ahead.",
  description:
    "Eduschol brings admissions, attendance, results, CBT, fees, staff, inventory and parent communication into one AI-native school platform that never invents a record.",
  path: "/",
});

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas">
      <MarketingNav />
      <main>
        <Hero />
        <TrustMarquee />
        <StatsBand />
        <Features />
        <AiSection />
        <Roles />
        <Stories />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
    </div>
  );
}
