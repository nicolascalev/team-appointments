import { Stack, Text, Title, TitleOrder } from "@mantine/core";
import React from "react";

type SectionIntroProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  order?: TitleOrder;
  maw?: number;
  children?: React.ReactNode;
};

/** Eyebrow + title + description block used at the top of landing sections. */
function SectionIntro({
  eyebrow,
  title,
  description,
  align = "center",
  order = 2,
  maw = 640,
  children,
}: SectionIntroProps) {
  const centered = align === "center";
  return (
    <Stack
      gap="sm"
      align={centered ? "center" : "flex-start"}
      ta={centered ? "center" : "left"}
      maw={maw}
      mx={centered ? "auto" : undefined}
    >
      {eyebrow && (
        <Text c="dimmed" size="sm">
          {eyebrow}
        </Text>
      )}
      <Title order={order} fw={500} fz={{ base: 30, sm: 40 }} lh={1.15}>
        {title}
      </Title>
      {description && (
        <Text c="dimmed" size="lg">
          {description}
        </Text>
      )}
      {children}
    </Stack>
  );
}

export default SectionIntro;
