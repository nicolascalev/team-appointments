import { Box, Container, Group, Stack, Text, Title } from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import { ButtonLink } from "./LinkComponents";
import { CONTACT_HREF, CTA_HREF } from "./links";

function SectionCTA({
  title = "Your booking link could be live today",
  description = "Create your team, add a service, share your link. It's free, and it stays free.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <Container size="xl" py={{ base: "3rem", sm: "5rem" }}>
      <Box
        bg="dark.9"
        className="rounded-md overflow-hidden relative"
        px={{ base: "lg", sm: "3rem" }}
        py={{ base: "3rem", sm: "4.5rem" }}
      >
        <div
          aria-hidden
          className="absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-40 blur-3xl"
          style={{ background: "var(--mantine-color-indigo-6)" }}
        />
        <Stack align="center" ta="center" gap="md" pos="relative">
          <Title
            order={2}
            c="white"
            fw={500}
            fz={{ base: 30, sm: 44 }}
            lh={1.1}
            maw={720}
          >
            {title}
          </Title>
          <Text c="dark.1" size="lg" maw={560}>
            {description}
          </Text>
          <Group gap="sm" justify="center" mt="sm">
            <ButtonLink
              href={CTA_HREF}
              variant="white"
              color="dark"
              size="md"
              rightSection={<IconArrowRight size={16} />}
            >
              Get started free
            </ButtonLink>
            <ButtonLink
              href={CONTACT_HREF}
              variant="subtle"
              color="gray.1"
              size="md"
            >
              Talk to us
            </ButtonLink>
          </Group>
          <Text c="dark.2" size="sm">
            No credit card. No per-seat pricing. No commission.
          </Text>
        </Stack>
      </Box>
    </Container>
  );
}

export default SectionCTA;
