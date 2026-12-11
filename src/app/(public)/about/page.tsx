import { ButtonLink } from "@/components/landing/LinkComponents";
import SectionCTA from "@/components/landing/SectionCTA";
import SectionIntro from "@/components/landing/SectionIntro";
import { CONTACT_HREF } from "@/components/landing/links";
import {
  Avatar,
  Badge,
  Card,
  Container,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import {
  IconCoinOff,
  IconHeartHandshake,
  IconLock,
  IconSparkles,
} from "@tabler/icons-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Teamlypro",
  description:
    "Teamlypro is free team booking software for appointment-based businesses. Why we built it, why it's free, and how we make money.",
  alternates: { canonical: "/about" },
};

const beliefs = [
  {
    icon: IconCoinOff,
    title: "Free means free",
    text: "No seat limits, no feature gates, no surprise invoice when your team grows. The software is free, full stop.",
  },
  {
    icon: IconLock,
    title: "Your clients are yours",
    text: "We don't run a marketplace, take a cut of your bookings or sell your data. The relationships you build stay with you.",
  },
  {
    icon: IconSparkles,
    title: "Simple beats bloated",
    text: "Booking, calendars and notifications that work every time are worth more than a hundred features nobody opens.",
  },
  {
    icon: IconHeartHandshake,
    title: "Built with the people who use it",
    text: "We talk to the businesses using Teamlypro and build what they actually need next. Your feedback shapes the roadmap.",
  },
];

const roadmap = [
  "Reminder emails before appointments",
  "Calendar sync with Google and Outlook",
  "An embeddable booking widget for your own website",
];

export default function AboutPage() {
  return (
    <div>
      <Container
        size="xl"
        pt={{ base: "3rem", sm: "5rem" }}
        pb={{ base: "3rem", sm: "5rem" }}
      >
        <SectionIntro
          order={1}
          eyebrow="About us"
          title="We think booking software shouldn't charge you per chair"
          description="Teamlypro is online booking for businesses that run on appointments and have a team: salons, barbershops, studios, clinics and more. We built it free, for everyone, on purpose."
          maw={760}
        />
      </Container>

      <div className="landing-cream">
        <Container size="xl" py={{ base: "4rem", sm: "6rem" }}>
          <SimpleGrid
            cols={{ base: 1, md: 2 }}
            spacing={{ base: "2rem", md: "4rem" }}
          >
            <Stack gap="sm">
              <Text c="dimmed" size="sm">
                Why Teamlypro exists
              </Text>
              <Title order={2} fw={500} fz={{ base: 28, sm: 36 }} lh={1.2}>
                Growing your team shouldn&apos;t grow your software bill
              </Title>
            </Stack>
            <Stack gap="md">
              <Text size="lg">
                Most booking tools charge for every person who takes
                appointments. Others are &quot;free&quot; but take a slice of
                your new clients. For a studio with a handful of staff, that
                adds up to real money every single month.
              </Text>
              <Text c="dimmed">
                We wanted something different: one booking link for the whole
                team, real-time availability for every person, a calendar
                everyone can see, and confirmation emails that just work. No
                per-seat pricing and no commission. So we built it.
              </Text>
            </Stack>
          </SimpleGrid>
        </Container>
      </div>

      <Container size="xl" py={{ base: "4rem", sm: "6rem" }}>
        <SectionIntro
          eyebrow="How we make money"
          title="Free software, paid help"
          description="Teamlypro is free to use, forever. We earn money by offering optional services: setting Teamlypro up for a business, adding booking to an existing website, and building integrations or custom features. If you never need us, you never pay."
        />
        <Group justify="center" mt="xl">
          <ButtonLink href="/pricing#services" variant="default">
            See our services
          </ButtonLink>
        </Group>
      </Container>

      <div className="landing-cream">
        <Container size="xl" py={{ base: "4rem", sm: "6rem" }}>
          <SectionIntro
            eyebrow="What we believe"
            title="The principles behind the product"
          />
          <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="xs" mt="2.5rem">
            {beliefs.map(({ icon: Icon, title, text }) => (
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
        </Container>
      </div>

      <Container size="xl" py={{ base: "4rem", sm: "6rem" }}>
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xs">
          <Card withBorder p="xl">
            <Stack gap="sm">
              <Group gap="xs">
                <Text c="dimmed" size="sm">
                  What&apos;s next
                </Text>
                <Badge variant="light" color="indigo" radius="sm">
                  Coming soon
                </Badge>
              </Group>
              <Title order={3} fw={500}>
                On the roadmap
              </Title>
              <Text size="sm" c="dimmed">
                Planned features, no promised dates. Tell us what matters most to you
                and it moves up the list.
              </Text>
              <Stack gap={6} mt="xs">
                {roadmap.map((item) => (
                  <Text key={item}>· {item}</Text>
                ))}
              </Stack>
            </Stack>
          </Card>
          <Card bg="dark.9" p="xl">
            <Stack gap="md" h="100%" justify="space-between">
              <Group gap="md" wrap="nowrap">
                <Avatar
                  src="/landing/support-avatar.webp"
                  alt="Nicolas, founder of Teamlypro"
                  size="lg"
                  radius="100%"
                />
                <div>
                  <Text c="white" fw={500}>
                    Hi, I&apos;m Nicolas, the founder.
                  </Text>
                  <Text c="dark.1" size="sm">
                    I&apos;d love to hear how you run your bookings today,
                    what&apos;s annoying about it, and what you&apos;d want
                    Teamlypro to do next.
                  </Text>
                </div>
              </Group>
              <div>
                <ButtonLink href={CONTACT_HREF} variant="white" color="dark">
                  Get in touch
                </ButtonLink>
              </div>
            </Stack>
          </Card>
        </SimpleGrid>
      </Container>

      <SectionCTA />
    </div>
  );
}
