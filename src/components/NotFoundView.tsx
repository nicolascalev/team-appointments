import { Box, Container, Group, Paper, Stack, Text, Title } from "@mantine/core";
import React from "react";

/**
 * Shared 404 layout: an "empty calendar page" illustration, a headline, a
 * short explanation and the next steps. Server component, so it can be used
 * by every not-found.tsx without adding client JavaScript.
 */
function NotFoundView({
  eyebrow = "Error 404",
  tileLabel = "Not found",
  title,
  description,
  actions,
  hint,
  children,
}: {
  eyebrow?: string;
  /** Text in the header band of the calendar-page illustration. */
  tileLabel?: string;
  title: string;
  description: React.ReactNode;
  /** Primary and secondary buttons. */
  actions: React.ReactNode;
  /** Small print under the buttons. */
  hint?: React.ReactNode;
  /** Extra content below, e.g. suggested articles. */
  children?: React.ReactNode;
}) {
  return (
    <Container size="lg" py={{ base: "3.5rem", sm: "6rem" }}>
      <Stack align="center" ta="center" gap="lg">
        <EmptyCalendarPage label={tileLabel} />
        <Text
          size="xs"
          fw={600}
          tt="uppercase"
          c="indigo"
          style={{ letterSpacing: "0.12em" }}
        >
          {eyebrow}
        </Text>
        <Title
          order={1}
          fw={500}
          fz={{ base: 30, sm: 44 }}
          lh={1.1}
          maw={640}
          style={{ textWrap: "balance" }}
        >
          {title}
        </Title>
        <Text c="dimmed" size="lg" maw={560} style={{ textWrap: "pretty" }}>
          {description}
        </Text>
        <Group gap="sm" justify="center" mt="xs">
          {actions}
        </Group>
        {hint && (
          <Text size="sm" c="dimmed" maw={520}>
            {hint}
          </Text>
        )}
      </Stack>
      {children && <Box mt={{ base: "3rem", sm: "4.5rem" }}>{children}</Box>}
    </Container>
  );
}

/** A tilted, empty day on a tear-off calendar, with "404" for the date. */
function EmptyCalendarPage({ label }: { label: string }) {
  return (
    <Box pos="relative" w={176} h={188} mb="xs" aria-hidden>
      {/* the page underneath */}
      <Paper
        withBorder
        radius="md"
        pos="absolute"
        inset={0}
        style={{ transform: "rotate(6deg) translate(10px, 6px)" }}
        bg="var(--mantine-color-default-hover)"
      />
      <Paper
        withBorder
        radius="md"
        shadow="md"
        pos="absolute"
        inset={0}
        style={{ transform: "rotate(-4deg)", overflow: "hidden" }}
      >
        <Box bg="indigo.6" py={10}>
          <Text
            c="white"
            size="xs"
            fw={600}
            tt="uppercase"
            style={{ letterSpacing: "0.14em" }}
          >
            {label}
          </Text>
        </Box>
        <Stack gap={6} align="center" justify="center" h={138}>
          <Text fz={64} fw={600} lh={1} style={{ letterSpacing: "-0.04em" }}>
            404
          </Text>
          <Group gap={6} justify="center">
            {Array.from({ length: 5 }, (_, i) => (
              <Box
                key={i}
                w={8}
                h={8}
                style={{
                  borderRadius: 999,
                  border: "1.5px solid var(--mantine-color-default-border)",
                }}
              />
            ))}
          </Group>
          <Text size="xs" c="dimmed">
            Nothing booked here
          </Text>
        </Stack>
      </Paper>
    </Box>
  );
}

export default NotFoundView;
