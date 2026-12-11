import {
  Box,
  Card,
  Container,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { IconArrowRight, IconCheck } from "@tabler/icons-react";
import Image from "next/image";
import { ButtonLink } from "./LinkComponents";
import { CTA_HREF } from "./links";

const highlights = [
  "Unlimited team members",
  "Unlimited bookings",
  "No credit card",
];

function SectionHero() {
  return (
    <Container size="xl" py={{ base: "3rem", sm: "5rem" }}>
      <SimpleGrid
        cols={{ base: 1, md: 2 }}
        spacing={{ base: "2.5rem", md: "4rem" }}
      >
        <Stack justify="center" gap="lg" align="flex-start">
          <Card withBorder py={4} px={10} radius="xl">
            <Text size="xs">
              100% free for teams: no seat limits, no booking fees
            </Text>
          </Card>
          <Text c="dimmed" size="sm">
            Team booking for salons, studios, clinics and shops
          </Text>
          <Title
            order={1}
            fw={500}
            fz={{ base: 38, sm: 52 }}
            lh={1.08}
            maw={600}
          >
            One booking link for your whole team. Free, forever.
          </Title>
          <Text size="lg" maw={540}>
            Clients pick the service, the team member and a time that&apos;s
            actually open, any hour of the day. You get a shared calendar, no
            double bookings and no per-seat bill at the end of the month.
          </Text>
          <Group gap="sm">
            <ButtonLink
              href={CTA_HREF}
              color="dark.9"
              className="landing-cta"
              size="md"
              rightSection={<IconArrowRight size={16} />}
            >
              Get started free
            </ButtonLink>
            <ButtonLink href="/#how-it-works" variant="default" size="md">
              See how it works
            </ButtonLink>
          </Group>
          <Group gap="md">
            {highlights.map((item) => (
              <Group key={item} gap={6} wrap="nowrap">
                <IconCheck size={16} />
                <Text size="sm" c="dimmed">
                  {item}
                </Text>
              </Group>
            ))}
          </Group>
        </Stack>

        <Stack gap="xs">
          <Box
            pos="relative"
            className="overflow-hidden rounded-sm bg-[#ded8ce]"
            style={{ aspectRatio: "1 / 1" }}
          >
            <Image
              src="/landing/hero-booking.webp"
              alt="A Teamlypro booking page: pick a service, a team member and an open time slot"
              fill
              priority
              sizes="(max-width: 992px) 100vw, 600px"
              style={{ objectFit: "cover" }}
            />
          </Box>
          <SimpleGrid cols={2} spacing="xs">
            <Card bg="dark.9" p="lg">
              <Stack gap={4} justify="space-between" h="100%">
                <Text c="white" fz={{ base: 28, sm: 34 }} fw={500} lh={1}>
                  $0
                </Text>
                <Text size="sm" c="dark.1">
                  per team member, per month. Add your whole staff, not just the
                  owner.
                </Text>
              </Stack>
            </Card>
            <Card bg="indigo.7" p="lg">
              <Stack gap={4} justify="space-between" h="100%">
                <Text c="white" fz={{ base: 28, sm: 34 }} fw={500} lh={1}>
                  0%
                </Text>
                <Text size="sm" c="indigo.0">
                  commission on bookings. Every client you win stays yours.
                </Text>
              </Stack>
            </Card>
          </SimpleGrid>
        </Stack>
      </SimpleGrid>
    </Container>
  );
}

export default SectionHero;
