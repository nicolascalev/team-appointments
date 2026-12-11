import CompetitorTable from "@/components/landing/CompetitorTable";
import SectionCTA from "@/components/landing/SectionCTA";
import SectionComparison from "@/components/landing/SectionComparison";
import SectionIntro from "@/components/landing/SectionIntro";
import { PRICING_CHECKED_ON } from "@/components/landing/competitors";
import {
  Card,
  Container,
  List,
  ListItem,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { IconCheck, IconClock } from "@tabler/icons-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Teamlypro vs Calendly, Cal.com, Fresha, Booksy & more | Teamlypro",
  description:
    "An honest comparison of team booking software pricing: per-seat fees, marketplace commissions and free plan limits for Calendly, Cal.com, Fresha, Booksy, Square, Acuity, Vagaro, Setmore and SimplyBook.me.",
  alternates: { canonical: "/compare" },
};

const goodFit = [
  "You have a team, and clients book a specific person",
  "You're tired of paying more every time you add a team member",
  "You don't want a marketplace taking a cut of your new clients",
  "You want online booking, a shared calendar and email confirmations, without the bloat",
];

const notYet = [
  "Online payments, deposits or no-show fees",
  "SMS or WhatsApp reminders",
  "Two-way sync with Google or Outlook calendars",
  "A consumer marketplace that sends you new clients",
  "Point of sale, inventory or payroll",
];

export default function ComparePage() {
  return (
    <div>
      <SectionComparison withTable={false} headingOrder={1} />

      <div className="landing-cream">
        <Container size="xl" py={{ base: "4rem", sm: "6rem" }}>
          <SectionIntro
            eyebrow="Side by side"
            title="How the popular booking tools charge"
            description={`Free plans, team pricing and fees, from each vendor's public pricing page (US, checked ${PRICING_CHECKED_ON}).`}
          />
          <Card mt="2.5rem" p={0} maw={1100} mx="auto">
            <CompetitorTable />
          </Card>
          <Text size="xs" c="dimmed" maw={1100} mx="auto" mt="sm">
            Prices change and can vary by country, billing period (monthly vs
            yearly) and plan. Fresha&apos;s pricing page shows local currency;
            US dollar figures are from its US pricing. &quot;Seat&quot; and
            &quot;user&quot; mean a team member who takes bookings. Always check
            the vendor&apos;s own site before deciding. Spotted something out of
            date? Let us know and we&apos;ll fix it.
          </Text>
        </Container>
      </div>

      <Container size="xl" py={{ base: "4rem", sm: "6rem" }}>
        <SectionIntro
          eyebrow="The honest part"
          title="Is Teamlypro right for you?"
          description="Free is great, but only if the tool does what you need. Here's where we fit, and where we don't (yet)."
        />
        <SimpleGrid
          cols={{ base: 1, md: 2 }}
          spacing="xs"
          mt="2.5rem"
          maw={1000}
          mx="auto"
        >
          <Card withBorder p="xl">
            <Title order={3} fw={500} mb="md">
              A great fit if…
            </Title>
            <List
              spacing="sm"
              icon={
                <ThemeIcon size={22} radius="xl" color="dark.9">
                  <IconCheck size={13} />
                </ThemeIcon>
              }
            >
              {goodFit.map((item) => (
                <ListItem key={item}>{item}</ListItem>
              ))}
            </List>
          </Card>
          <Card withBorder p="xl">
            <Stack gap={4} mb="md">
              <Title order={3} fw={500}>
                Not built in yet
              </Title>
              <Text size="sm" c="dimmed">
                Several competitors offer these today. If you rely on them, they
                may suit you better for now.
              </Text>
            </Stack>
            <List
              spacing="sm"
              icon={
                <ThemeIcon size={22} radius="xl" color="gray" variant="light">
                  <IconClock size={13} />
                </ThemeIcon>
              }
            >
              {notYet.map((item) => (
                <ListItem key={item}>{item}</ListItem>
              ))}
            </List>
          </Card>
        </SimpleGrid>
      </Container>

      <SectionCTA
        title="Try it with your team today"
        description="It's free, so the only thing to lose is the per-seat bill. Need help moving over? We can set it up for you."
      />
    </div>
  );
}
