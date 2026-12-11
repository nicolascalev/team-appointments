import {
  Avatar,
  Box,
  Card,
  Container,
  Group,
  List,
  ListItem,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import {
  IconBolt,
  IconBuildingStore,
  IconCalendarCancel,
  IconCheck,
  IconClockPause,
  IconHourglass,
  IconMailCheck,
} from "@tabler/icons-react";
import Image from "next/image";
import { ButtonLink } from "./LinkComponents";
import SectionIntro from "./SectionIntro";
import { CONTACT_HREF, CTA_HREF } from "./links";

const showcases = [
  {
    eyebrow: "Online booking",
    title: "A booking page your clients will actually use",
    body: "Share teamlypro.com/your-studio on Instagram, Google or your website. Clients choose a service, pick a specific team member or anyone available, see real open times and confirm with their name and email. No app to download, no account to create.",
    bullets: [
      "Service, team member and time in a few taps",
      "Only shows times that are genuinely free",
      "Looks great on any phone",
    ],
    image: "/landing/feature-booking-link.webp",
    alt: "Teamlypro public booking page on a phone, showing services and team members",
  },
  {
    eyebrow: "Calendars",
    title: "See the whole team's month, or just your own",
    body: "Owners and admins get a team calendar with every appointment across the staff. Each team member gets a personal calendar with only their bookings. Click any day to see who's booked, for what, and when.",
    bullets: [
      "Team calendar for admins",
      "Personal calendar for every team member",
      "Filter by team member in one click",
    ],
    image: "/landing/feature-calendar.webp",
    alt: "Teamlypro team calendar with appointments for several team members",
  },
  {
    eyebrow: "Team management",
    title: "Your team, your hours, your rules",
    body: "Invite staff by email and make them admins or members. Set the studio's business hours, each person's working hours, and block off holidays or breaks. Decide who performs which service, and Teamlypro only offers slots that fit.",
    bullets: [
      "Email invites with admin and member roles",
      "Business hours plus per-person availability",
      "Time off and block-offs in seconds",
    ],
    image: "/landing/feature-team.webp",
    alt: "Teamlypro team settings with team members, roles and availability",
  },
];

const details = [
  {
    icon: IconBolt,
    lead: "Real-time slot checks.",
    text: "Every time is re-checked at the moment of booking, so two clients can never grab the same slot.",
  },
  {
    icon: IconHourglass,
    lead: "Durations and buffers.",
    text: "Set how long each service takes and add clean-up or prep time after it.",
  },
  {
    icon: IconClockPause,
    lead: "Minimum booking notice.",
    text: "No more surprise walk-in bookings. Require minutes, hours or days of notice.",
  },
  {
    icon: IconMailCheck,
    lead: "Automatic emails.",
    text: "Confirmations go to the client, the team member and admins. Cancellations notify your team.",
  },
  {
    icon: IconCalendarCancel,
    lead: "Self-service cancellations.",
    text: "Clients cancel from their confirmation page, right next to your cancellation policy.",
  },
  {
    icon: IconBuildingStore,
    lead: "More than one business?",
    text: "Run several teams from one account and switch between them in a click.",
  },
];

function SectionFeatures() {
  return (
    <div className="landing-cream" id="features">
      <Container size="xl" py={{ base: "4rem", sm: "6rem" }}>
        <SectionIntro
          eyebrow="Features"
          title="Everything your front desk does, without the front desk"
          description="Teamlypro handles the back-and-forth of booking so your team can focus on clients. Every feature is included for free."
        />

        <Stack gap="4.5rem" mt={{ base: "3rem", sm: "4.5rem" }}>
          {showcases.map((item, index) => (
            <SimpleGrid
              key={item.title}
              cols={{ base: 1, md: 2 }}
              spacing={{ base: "xl", md: "4rem" }}
            >
              <Stack
                justify="center"
                gap="sm"
                className={index % 2 === 1 ? "md:order-2" : ""}
              >
                <Text c="dimmed" size="sm">
                  {item.eyebrow}
                </Text>
                <Title order={3} fw={500} fz={{ base: 26, sm: 32 }} lh={1.2}>
                  {item.title}
                </Title>
                <Text>{item.body}</Text>
                <List
                  mt="xs"
                  spacing={6}
                  icon={
                    <ThemeIcon size={20} radius="xl" color="dark.9">
                      <IconCheck size={12} />
                    </ThemeIcon>
                  }
                >
                  {item.bullets.map((bullet) => (
                    <ListItem key={bullet}>
                      <Text size="sm">{bullet}</Text>
                    </ListItem>
                  ))}
                </List>
              </Stack>
              <Box
                pos="relative"
                className={`overflow-hidden rounded-sm bg-[#ded8ce] ${
                  index % 2 === 1 ? "md:order-1" : ""
                }`}
                style={{ aspectRatio: "4 / 3" }}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 992px) 100vw, 600px"
                  style={{ objectFit: "cover" }}
                />
              </Box>
            </SimpleGrid>
          ))}
        </Stack>

        <Text
          ta="center"
          size="xl"
          fw={500}
          maw={640}
          mx="auto"
          mt={{ base: "4rem", sm: "6rem" }}
          mb="xl"
        >
          The details that keep a busy day running.{" "}
          <Text c="dimmed" component="span" inherit>
            Small things, handled for you, on every booking.
          </Text>
        </Text>
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="xs">
          {details.map(({ icon: Icon, lead, text }) => (
            <Card key={lead} p="lg">
              <Stack gap="md">
                <Icon size={24} stroke={1.5} />
                <Text>
                  {lead}{" "}
                  <Text c="dimmed" component="span" inherit>
                    {text}
                  </Text>
                </Text>
              </Stack>
            </Card>
          ))}
        </SimpleGrid>

        <Group justify="center" mt="xl">
          <Card bg="dark.9" w="100%" maw={640} radius="md">
            <Group
              justify="space-between"
              align="center"
              gap="md"
              wrap="nowrap"
              display={{ base: "none", sm: "flex" }}
            >
              <Group gap="md" wrap="nowrap">
                <Avatar
                  src="/landing/support-avatar.webp"
                  alt="Nicolas, founder of Teamlypro"
                  radius="100%"
                  size="md"
                />
                <div>
                  <Text c="white">Hi, I&apos;m Nicolas, the founder.</Text>
                  <Text size="sm" c="dimmed">
                    Questions, ideas or need help getting set up? Just ask.
                  </Text>
                </div>
              </Group>
              <ButtonLink href={CONTACT_HREF} variant="white" color="dark">
                Contact us
              </ButtonLink>
            </Group>
            <Stack
              align="center"
              gap="sm"
              display={{ base: "flex", sm: "none" }}
            >
              <Avatar
                src="/landing/support-avatar.webp"
                alt="Nicolas, founder of Teamlypro"
                radius="100%"
                size="lg"
              />
              <div>
                <Text c="white" ta="center">
                  Hi, I&apos;m Nicolas, the founder.
                </Text>
                <Text size="sm" c="dimmed" ta="center">
                  Questions, ideas or need help getting set up? Just ask.
                </Text>
              </div>
              <Group gap="xs">
                <ButtonLink href={CONTACT_HREF} variant="white" color="dark">
                  Contact us
                </ButtonLink>
                <ButtonLink href={CTA_HREF} color="indigo">
                  Get started
                </ButtonLink>
              </Group>
            </Stack>
          </Card>
        </Group>
      </Container>
    </div>
  );
}

export default SectionFeatures;
