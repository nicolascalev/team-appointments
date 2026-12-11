import SectionBlog from "@/components/landing/SectionBlog";
import SectionComparison from "@/components/landing/SectionComparison";
import SectionCTA from "@/components/landing/SectionCTA";
import SectionFAQ from "@/components/landing/SectionFAQ";
import SectionFeatures from "@/components/landing/SectionFeatures";
import SectionHero from "@/components/landing/SectionHero";
import SectionIndustries from "@/components/landing/SectionIndustries";
import SectionMovingBanner from "@/components/landing/SectionMovingBanner";
import SectionPricing from "@/components/landing/SectionPricing";
import SectionSteps from "@/components/landing/SectionSteps";
import SectionVideo from "@/components/landing/SectionVideo";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: {
    absolute: "Teamlypro | Free online booking for teams, salons and studios",
  },
  description:
    "One booking link for your whole team. Clients pick the service, the team member and an open time. Free forever: no per-seat pricing, no commission, no credit card.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div>
      <SectionHero />
      <SectionMovingBanner />
      <SectionFeatures />
      <div className="landing-cream pb-4">
        <SectionVideo />
      </div>
      <SectionComparison />
      <SectionSteps />
      <SectionIndustries />
      <SectionPricing />
      {/* Streams in once the CMS responds; renders nothing if it's unavailable */}
      <Suspense fallback={null}>
        <SectionBlog />
      </Suspense>
      <SectionFAQ />
      <SectionCTA />
    </div>
  );
}
