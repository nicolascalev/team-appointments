"use client";

/**
 * Mantine Button / Anchor rendered as a next/link. Server components can't pass
 * `component={Link}` (a function) across the client boundary, so they use these.
 */
import { Anchor, AnchorProps, Button, ButtonProps } from "@mantine/core";
import Link from "next/link";
import React from "react";

type LinkProps = { href: string } & Omit<
  React.ComponentPropsWithoutRef<"a">,
  "href" | "color" | "style"
>;

export function ButtonLink(props: ButtonProps & LinkProps) {
  return <Button component={Link} {...props} />;
}

export function AnchorLink(props: AnchorProps & LinkProps) {
  return <Anchor component={Link} {...props} />;
}
