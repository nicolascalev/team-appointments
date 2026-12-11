import { Card, Container, SimpleGrid, Stack, Text } from "@mantine/core";
import {
  IconBarbell,
  IconBrush,
  IconCar,
  IconMassage,
  IconNeedle,
  IconPaw,
  IconSchool,
  IconScissors,
  IconSparkles,
  IconStethoscope,
} from "@tabler/icons-react";
import SectionIntro from "./SectionIntro";

const industries = [
  {
    icon: IconScissors,
    name: "Barbershops",
    text: "Let regulars book their favorite barber, and new clients see who's free.",
  },
  {
    icon: IconBrush,
    name: "Hair & beauty salons",
    text: "Cuts, color and treatments with the right duration for each.",
  },
  {
    icon: IconSparkles,
    name: "Nail, lash & brow studios",
    text: "Fill every chair without a stream of DMs asking for times.",
  },
  {
    icon: IconMassage,
    name: "Spas & massage",
    text: "Buffers between sessions so rooms are reset before the next client.",
  },
  {
    icon: IconNeedle,
    name: "Tattoo & piercing",
    text: "Consults and sessions with the right artist, on their schedule.",
  },
  {
    icon: IconStethoscope,
    name: "Physio, chiro & therapy",
    text: "Practitioner-specific bookings with notice periods you control.",
  },
  {
    icon: IconBarbell,
    name: "Personal trainers",
    text: "One link for the whole gym team, each with their own hours.",
  },
  {
    icon: IconPaw,
    name: "Pet groomers",
    text: "Different durations for a quick trim and the full pamper.",
  },
  {
    icon: IconSchool,
    name: "Tutors & lessons",
    text: "Students pick the teacher and the slot that suits them.",
  },
  {
    icon: IconCar,
    name: "Car detailing",
    text: "Packages, durations and prep time between jobs, all built in.",
  },
];

function SectionIndustries() {
  return (
    <div className="landing-cream" id="industries">
      <Container size="xl" py={{ base: "4rem", sm: "6rem" }}>
        <SectionIntro
          eyebrow="Who it's for"
          title="Built for businesses that run on appointments"
          description="If your clients book time with a specific person on your team, Teamlypro was made for you."
        />
        <SimpleGrid cols={{ base: 2, md: 3, lg: 5 }} spacing="xs" mt="2.5rem">
          {industries.map(({ icon: Icon, name, text }) => (
            <Card key={name} p={{ base: "md", sm: "lg" }}>
              <Stack gap="sm">
                <Icon size={26} stroke={1.5} />
                <div>
                  <Text fw={500}>{name}</Text>
                  <Text size="sm" c="dimmed" mt={4}>
                    {text}
                  </Text>
                </div>
              </Stack>
            </Card>
          ))}
        </SimpleGrid>
        <Text ta="center" c="dimmed" size="sm" mt="xl">
          Run something else? Coaches, photographers, consultants, repair shops:
          if clients book time with your team, it works.
        </Text>
      </Container>
    </div>
  );
}

export default SectionIndustries;
