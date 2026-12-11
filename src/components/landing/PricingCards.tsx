import {
  Badge,
  Card,
  List,
  ListItem,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { IconCheck } from "@tabler/icons-react";
import { ButtonLink } from "./LinkComponents";
import { CONTACT_HREF, CTA_HREF } from "./links";

export const freePlanFeatures = [
  "Unlimited team members",
  "Unlimited services and bookings",
  "Public booking page for your team",
  "Team calendar and personal calendars",
  "Business hours, availability and time off",
  "Email confirmations and cancellations",
  "Admin and member roles",
  "No commission, no card, no trial clock",
];

export const serviceFeatures = [
  "We set up your team, services, hours and staff for you",
  "Booking added to your existing website",
  "Connections to the tools you already use",
  "Custom integrations and features for your business",
  "Priority help from the people who build Teamlypro",
];

function Check({ dark = false }: { dark?: boolean }) {
  return (
    <ThemeIcon size={20} radius="xl" color={dark ? "indigo.5" : "dark.9"}>
      <IconCheck size={12} />
    </ThemeIcon>
  );
}

/** "Free forever" plan + optional done-for-you services. Used on / and /pricing. */
function PricingCards() {
  return (
    <SimpleGrid
      cols={{ base: 1, sm: 2 }}
      spacing="xs"
      maw={960}
      mx="auto"
      w="100%"
    >
      <Card withBorder p="xl" radius="sm">
        <Stack gap="lg" h="100%">
          <div>
            <Title order={3} fw={500}>
              Teamlypro
            </Title>
            <Text fz={{ base: 28, sm: 32 }} c="dimmed" lh={1.3}>
              $0, free forever
            </Text>
          </div>
          <Text size="sm">
            The whole app, for your whole team. No plans to compare, no features
            held back.
          </Text>
          <ButtonLink
            href={CTA_HREF}
            color="dark.9"
            className="landing-cta"
            fullWidth
          >
            Get started free
          </ButtonLink>
          <div>
            <Text size="sm" fw={500} mb="xs">
              What&apos;s included?
            </Text>
            <List spacing={8} icon={<Check />}>
              {freePlanFeatures.map((f) => (
                <ListItem key={f}>
                  <Text size="sm">{f}</Text>
                </ListItem>
              ))}
            </List>
          </div>
          <Text size="xs" c="dimmed" mt="auto">
            No credit card, no contract, no catch.
          </Text>
        </Stack>
      </Card>

      <Card bg="dark.9" p="xl" radius="sm" pos="relative">
        <Badge
          pos="absolute"
          top={16}
          right={16}
          color="indigo.5"
          variant="filled"
          radius="sm"
        >
          Optional
        </Badge>
        <Stack gap="lg" h="100%">
          <div>
            <Title order={3} fw={500} c="white">
              Setup & integration services
            </Title>
            <Text fz={{ base: 28, sm: 32 }} c="dark.1" lh={1.3}>
              Custom quote
            </Text>
          </div>
          <Text size="sm" c="dark.0">
            Short on time, or want booking built into your own website? We do it
            for you. You only pay for the work, never for the software.
          </Text>
          <ButtonLink
            href={CONTACT_HREF}
            variant="white"
            color="dark"
            fullWidth
          >
            Talk to us
          </ButtonLink>
          <div>
            <Text size="sm" fw={500} c="white" mb="xs">
              What we can do
            </Text>
            <List spacing={8} icon={<Check dark />}>
              {serviceFeatures.map((f) => (
                <ListItem key={f}>
                  <Text size="sm" c="white">
                    {f}
                  </Text>
                </ListItem>
              ))}
            </List>
          </div>
          <Text size="xs" c="dark.2" mt="auto">
            One-off or ongoing, your choice. Your Teamlypro account stays free
            either way.
          </Text>
        </Stack>
      </Card>
    </SimpleGrid>
  );
}

export default PricingCards;
