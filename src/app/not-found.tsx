import Logo from "@/components/Logo";
import NotFoundView from "@/components/NotFoundView";
import { AnchorLink, ButtonLink } from "@/components/landing/LinkComponents";
import { Box, Container, Group, Text } from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";

// Root 404: any URL that matches no route (e.g. /admin/typo or /a/b/c), and any
// notFound() without a closer not-found.tsx. It renders inside the root layout
// only, so it brings its own slim header.
const POPULAR_PAGES = [
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Compare", href: "/compare" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <Box mih="100dvh" className="flex flex-col">
      <Box
        component="header"
        style={{ borderBottom: "1px solid var(--mantine-color-default-border)" }}
      >
        <Container size="xl" h={60} className="flex items-center">
          <Group justify="space-between" w="100%" wrap="nowrap">
            <Link href="/" aria-label="Teamlypro home">
              <Logo />
            </Link>
            <ButtonLink href="/login" variant="default" size="sm">
              Log in
            </ButtonLink>
          </Group>
        </Container>
      </Box>

      <Box component="main" className="flex-1">
        <NotFoundView
          title="This page isn't on the schedule"
          description="The link may be broken, or the page may have moved. Here are a few places to go instead."
          actions={
            <>
              <ButtonLink
                href="/"
                size="md"
                rightSection={<IconArrowRight size={16} />}
              >
                Back to home
              </ButtonLink>
              <ButtonLink href="/contact" size="md" variant="default">
                Contact us
              </ButtonLink>
            </>
          }
          hint={
            <Group gap="md" justify="center" component="span">
              {POPULAR_PAGES.map((page) => (
                <AnchorLink key={page.href} href={page.href} size="sm">
                  {page.label}
                </AnchorLink>
              ))}
            </Group>
          }
        />
      </Box>

      <Container size="xl" py="lg" w="100%">
        <Text size="xs" c="dimmed" ta="center">
          Teamlypro · Free online booking for teams
        </Text>
      </Container>
    </Box>
  );
}
