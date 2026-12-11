import { Container } from "@mantine/core";
import PricingCards from "./PricingCards";
import SectionIntro from "./SectionIntro";

function SectionPricing() {
  return (
    <Container size="xl" py={{ base: "4rem", sm: "6rem" }} id="pricing">
      <SectionIntro
        eyebrow="Pricing"
        title="Free software. Expert help when you want it."
        description="Teamlypro is free for every team, at every size. If you'd like us to set it up or plug it into your website, we do that too."
      />
      <div className="mt-10">
        <PricingCards />
      </div>
    </Container>
  );
}

export default SectionPricing;
