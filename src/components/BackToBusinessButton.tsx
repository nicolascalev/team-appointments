"use client";

import { Button } from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";
import { useParams } from "next/navigation";

/** Links to the business page of the current /[slug]/... route. */
export default function BackToBusinessButton({ label }: { label: string }) {
  const params = useParams<{ slug?: string }>();
  if (!params.slug) return null;
  return (
    <Button
      component={Link}
      href={`/${params.slug}`}
      size="md"
      leftSection={<IconArrowLeft size={16} />}
    >
      {label}
    </Button>
  );
}
