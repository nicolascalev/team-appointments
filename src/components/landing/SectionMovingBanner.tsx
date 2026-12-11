import { Box, Group, Marquee, Text, ThemeIcon } from "@mantine/core";
import { IconCheck } from "@tabler/icons-react";

const defaultItems = [
  "Free for your whole team",
  "No per-seat pricing",
  "No booking commission",
  "Real-time availability",
  "No double bookings",
  "Clients choose their pro",
  "Email confirmations built in",
];

function SectionMovingBanner({
  items = defaultItems,
  reverse = false,
}: {
  items?: string[];
  reverse?: boolean;
}) {
  return (
    <Box bg="dark.9" py="md" style={{ overflow: "hidden" }}>
      <Marquee
        reverse={reverse}
        duration={60000}
        repeat={2}
        gap="xl"
        fadeEdges={false}
        aria-label={items.join(", ")}
      >
        {items.map((item) => (
          <Group key={item} gap="md" wrap="nowrap" align="center">
            <ThemeIcon color="indigo" size="xl" aria-hidden>
              <IconCheck size={24} />
            </ThemeIcon>
            <Text
              c="white"
              fw={500}
              fz={{ base: 20, sm: 24 }}
              style={{ whiteSpace: "nowrap" }}
            >
              {item}
            </Text>
          </Group>
        ))}
      </Marquee>
    </Box>
  );
}

export default SectionMovingBanner;
