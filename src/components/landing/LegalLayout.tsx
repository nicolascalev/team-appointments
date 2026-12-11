import { Alert, Container, Text, Title, Typography } from "@mantine/core";
import { IconAlertTriangle } from "@tabler/icons-react";
import React from "react";

export const LEGAL_LAST_UPDATED = "December 10, 2026";

/** Shared layout for /privacy and /terms (works in light and dark mode). */
function LegalLayout({
  title,
  intro,
  children,
}: {
  title: string;
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Container size="sm" py={{ base: "3rem", sm: "5rem" }}>
      <Alert
        variant="light"
        color="yellow"
        icon={<IconAlertTriangle size={18} />}
        title="Draft, pending legal review"
        mb="xl"
      >
        This document is a plain-English draft and has not yet been reviewed by
        a lawyer. It will be updated before it is final, and it is not legal
        advice.
      </Alert>
      <Text c="dimmed" size="sm">
        Last updated: {LEGAL_LAST_UPDATED}
      </Text>
      <Title order={1} fw={500} fz={{ base: 34, sm: 44 }} mt="xs" mb="md">
        {title}
      </Title>
      <Text size="lg" c="dimmed" mb="xl">
        {intro}
      </Text>
      <Typography className="legal-prose">{children}</Typography>
    </Container>
  );
}

export default LegalLayout;
