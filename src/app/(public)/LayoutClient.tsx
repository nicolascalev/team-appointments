"use client";
import Footer from "@/components/landing/Footer";
import { CTA_HREF, headerLinks, LOGIN_HREF } from "@/components/landing/links";
import Logo from "@/components/Logo";
import {
  AppShell,
  Box,
  Burger,
  Button,
  Container,
  Divider,
  Group,
  NavLink,
  Stack,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function LayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const [opened, { toggle, close }] = useDisclosure();
  const pathname = usePathname();
  useEffect(() => {
    close();
  }, [pathname, close]);

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: 300,
        breakpoint: "md",
        collapsed: { desktop: true, mobile: !opened },
      }}
      padding="md"
    >
      <AppShell.Header>
        <Container h="100%" className="flex items-center" size="xl">
          <Group
            h="100%"
            gap="md"
            wrap="nowrap"
            justify="space-between"
            w="100%"
          >
            <Group align="center" gap="md" wrap="nowrap">
              <Burger
                opened={opened}
                onClick={toggle}
                hiddenFrom="md"
                size="sm"
                aria-label="Toggle navigation"
              />
              <Link href="/" aria-label="Teamlypro home">
                <Logo />
              </Link>
              <Box visibleFrom="md" component="nav">
                {headerLinks.map((link) => (
                  <Button
                    key={link.href}
                    variant="subtle"
                    size="sm"
                    c="inherit"
                    component={Link}
                    href={link.href}
                    onClick={close}
                  >
                    {link.label}
                  </Button>
                ))}
              </Box>
            </Group>
            <Group gap="xs" wrap="nowrap">
              <Button
                component={Link}
                href={LOGIN_HREF}
                variant="subtle"
                c="inherit"
                visibleFrom="xs"
              >
                Log in
              </Button>
              <Button
                component={Link}
                href={CTA_HREF}
                color="dark.9"
                className="landing-cta"
              >
                Get started free
              </Button>
            </Group>
          </Group>
        </Container>
      </AppShell.Header>
      <AppShell.Navbar p="md">
        <Stack gap={4}>
          {headerLinks.map((link) => (
            <NavLink
              key={link.href}
              component={Link}
              href={link.href}
              label={link.label}
              onClick={close}
              active={pathname === link.href}
            />
          ))}
        </Stack>
        <Divider my="md" />
        <Stack gap="xs">
          <Button
            component={Link}
            href={CTA_HREF}
            color="dark.9"
            className="landing-cta"
            fullWidth
          >
            Get started free
          </Button>
          <Button
            component={Link}
            href={LOGIN_HREF}
            variant="default"
            fullWidth
          >
            Log in
          </Button>
        </Stack>
      </AppShell.Navbar>
      <AppShell.Main p="0px" pt="60px">
        {children}
      </AppShell.Main>
      <Footer />
    </AppShell>
  );
}
