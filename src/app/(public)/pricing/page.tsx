import { ButtonLink } from "@/components/landing/LinkComponents";
import PricingCards from "@/components/landing/PricingCards";
import SectionCTA from "@/components/landing/SectionCTA";
import SectionFAQ from "@/components/landing/SectionFAQ";
import SectionIntro from "@/components/landing/SectionIntro";
import { pricingFaq } from "@/components/landing/faq";
import { CONTACT_HREF } from "@/components/landing/links";
import { Card, Container, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import {
  IconCode,
  IconPlug,
  IconSettings,
  IconTool,
} from "@tabler/icons-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing | Teamlypro",
  description:
    "Teamlypro is free forever for every team: unlimited team members and bookings, no per-seat pricing, no commission. Optional paid setup and integration services.",
  alternates: { canonical: "/pricing" },
};

const services = [
  {
    icon: IconSettings,
    title: "Done-for-you setup",
    text: "Send us your services, prices, team and opening hours. We set up your team, invite your staff and hand you a booking link that's ready to share.",
  },
  {
    icon: IconCode,
    title: "Booking on your website",
    text: "We add booking to the website you already have, styled to fit, so clients can book without leaving your site.",
  },
  {
    icon: IconPlug,
    title: "Connections to your tools",
    text: "Need bookings to show up somewhere else, or data to flow into another system? We build the connection.",
  },
  {
    icon: IconTool,
    title: "Custom work",
    text: "Something specific to your business? Tell us about it and we'll tell you honestly whether and how we can build it.",
  },
];

export default function PricingPage() {
  return (
    <div>
      <Container
        size="xl"
        pt={{ base: "3rem", sm: "5rem" }}
        pb={{ base: "3rem", sm: "4rem" }}
      >
        <SectionIntro
          order={1}
          eyebrow="Pricing"
          title="Free forever. For the whole team."
          description="No per-seat pricing, no booking fees, no commission and no credit card. Every feature is included for every business. If you want a hand, we offer paid setup and integration services."
        />
        <div className="mt-10">
          <PricingCards />
        </div>
      </Container>

      <div className="landing-cream" id="services">
        <Container size="xl" py={{ base: "4rem", sm: "6rem" }}>
          <SectionIntro
            eyebrow="Setup & integration services"
            title="Want it done for you? We do that too."
            description="The software is free. Our time isn't, and that's how Teamlypro pays its bills. Every project gets a clear quote before any work starts."
          />
          <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="xs" mt="2.5rem">
            {services.map(({ icon: Icon, title, text }) => (
              <Card key={title} p="lg">
                <Stack gap="sm">
                  <Icon size={26} stroke={1.5} />
                  <Text fw={500}>{title}</Text>
                  <Text size="sm" c="dimmed">
                    {text}
                  </Text>
                </Stack>
              </Card>
            ))}
          </SimpleGrid>
          <Stack align="center" mt="xl" gap="xs">
            <ButtonLink
              href={CONTACT_HREF}
              color="dark.9"
              className="landing-cta"
              size="md"
            >
              Tell us what you need
            </ButtonLink>
            <Text size="sm" c="dimmed" ta="center">
              Using a service never changes your plan. Your account stays free.
            </Text>
          </Stack>
        </Container>
      </div>

      <Container size="md" py={{ base: "4rem", sm: "6rem" }}>
        <Stack gap="sm" ta="center" align="center">
          <Text c="dimmed" size="sm">
            Why free?
          </Text>
          <Title order={2} fw={500} fz={{ base: 28, sm: 36 }} lh={1.2}>
            Booking software shouldn&apos;t cost more every time you hire
          </Title>
          <Text size="lg" c="dimmed" maw={680}>
            Per-seat pricing punishes growing teams, and commissions eat into
            the clients you worked hard to win. We&apos;d rather give the
            software away and earn our money helping the businesses that want
            extra help. It keeps us honest: we only get paid when we&apos;re
            genuinely useful.
          </Text>
        </Stack>
      </Container>

      <SectionFAQ items={pricingFaq} title="Pricing questions" />
      <SectionCTA />
    </div>
  );
}
