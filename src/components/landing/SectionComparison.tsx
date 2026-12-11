import {
  Box,
  Card,
  Container,
  Group,
  SimpleGrid,
  Stack,
  StyleProp,
  Text,
  Title,
} from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import { ButtonLink, AnchorLink } from "./LinkComponents";
import React from "react";
import CompetitorTable from "./CompetitorTable";
import SectionIntro from "./SectionIntro";
import { PRICING_CHECKED_ON } from "./competitors";
import { CTA_HREF } from "./links";

/**
 * Head-to-head rows. Right-hand values summarise public competitor pricing,
 * see docs/competitor-research.md before changing any number.
 */
const rows = [
  {
    label: "Price for your team",
    us: "$0, whatever the team size",
    them: "Often $10–$20 per team member, every month",
  },
  {
    label: "Commission on clients",
    us: "None, ever",
    them: "Some take 20–30% of a new client's first visit",
  },
  {
    label: "Free plan",
    us: "Every feature, for everyone",
    them: "Often 1 user, 1 event type or 10 bookings a month",
  },
  {
    label: "Team features",
    us: "Included",
    them: "Usually locked behind a paid team plan",
  },
  {
    label: "To get started",
    us: "An email address",
    them: "A 7–30 day trial, then a card",
  },
];

function VsCard({ title, side }: { title: string; side: "us" | "them" }) {
  const align: StyleProp<React.CSSProperties["textAlign"]> =
    side === "them" ? { base: "left", sm: "right" } : "left";
  return (
    <Card bg="dark.9" p="lg">
      <Stack gap="xs">
        <Title order={3} fw={500} c="white" ta={align}>
          {title}
        </Title>
        <div className="h-0 sm:h-8" />
        {rows.map((row, i) => (
          <div
            key={row.label}
            className={
              i < rows.length - 1 ? "border-b border-b-[#2a2a2a] pb-2" : "pb-1"
            }
          >
            <Text c="dimmed" size="sm" ta={align}>
              {row.label}
            </Text>
            <Text c="white" size="sm" ta={align}>
              {row[side]}
            </Text>
          </div>
        ))}
      </Stack>
    </Card>
  );
}

function SectionComparison({
  withTable = true,
  headingOrder = 2,
}: {
  withTable?: boolean;
  headingOrder?: 1 | 2;
}) {
  return (
    <Container size="xl" py={{ base: "4rem", sm: "6rem" }} id="compare">
      <SectionIntro
        order={headingOrder}
        eyebrow="Teamlypro vs the competition"
        title={
          <>
            Why pay per chair <br className="hidden sm:block" />
            when you don&apos;t have to?
          </>
        }
        description="Most booking tools charge for every team member, take a cut of new clients, or both. Teamlypro does neither. Here's the honest comparison."
      />

      <div className="flex justify-center w-full">
        <SimpleGrid
          cols={{ base: 1, sm: 2 }}
          w="100%"
          maw={720}
          mt="2.5rem"
          spacing="xs"
          pos="relative"
        >
          <VsCard title="Teamlypro" side="us" />
          {/* Mobile: badge sits between the stacked cards */}
          <div className="sm:hidden flex justify-center -my-5 relative z-10">
            <div className="bg-white py-2 px-4 rounded-sm shadow-sm">
              <Title order={3} fw={600} c="dark.9">
                VS
              </Title>
            </div>
          </div>
          <VsCard title="Typical booking apps" side="them" />
          <div className="hidden sm:block absolute left-1/2 top-[68px] -translate-x-1/2 bg-white py-2 px-4 text-center rounded-sm">
            <Title order={3} fw={600} c="dark.9">
              VS
            </Title>
          </div>
        </SimpleGrid>
      </div>
      <div className="flex justify-center w-full mt-[-1px]">
        <Card bg="indigo.7" p="lg" w="100%" maw={720} mt="xs">
          <Group justify="center" gap="md">
            <Title order={3} fw={500} c="white" ta="center">
              Keep the money you&apos;d spend on seats.
            </Title>
            <ButtonLink href={CTA_HREF} color="dark.9">
              Get started free
            </ButtonLink>
          </Group>
        </Card>
      </div>

      {withTable && (
        <Box mt={{ base: "3rem", sm: "4.5rem" }} maw={1100} mx="auto">
          <Text fw={500} size="lg" mb="xs">
            How the popular tools charge
          </Text>
          <CompetitorTable featuredOnly />
          <Stack gap={4} mt="sm">
            <Text size="xs" c="dimmed">
              Based on each vendor&apos;s public US pricing page, checked{" "}
              {PRICING_CHECKED_ON}. Prices change and may vary by country,
              billing period and plan; check the vendor&apos;s site for current
              pricing. Several of these tools offer features Teamlypro
              doesn&apos;t have yet, like online payments.
            </Text>
            <AnchorLink href="/compare" size="sm" c="indigo.7" fw={500}>
              <Group gap={4} component="span">
                See the full comparison <IconArrowRight size={14} />
              </Group>
            </AnchorLink>
          </Stack>
        </Box>
      )}
    </Container>
  );
}

export default SectionComparison;
