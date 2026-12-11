import {
  Box,
  Container,
  Divider,
  Group,
  SimpleGrid,
  Stack,
  Text,
} from "@mantine/core";
import { AnchorLink, ButtonLink } from "./LinkComponents";
import React from "react";
import { CTA_HREF, footerColumns } from "./links";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <Box bg="dark.9" component="footer">
      <Container size="xl" pt={{ base: "3rem", sm: "4.5rem" }} pb="2rem">
        <SimpleGrid
          cols={{ base: 1, md: 3 }}
          spacing={{ base: "2.5rem", md: "4rem" }}
        >
          <Stack gap="sm" align="flex-start">
            <Text c="white" fw={500} fz="xl">
              Teamlypro
            </Text>
            <Text c="dark.1" size="sm" maw={320}>
              Free online booking for teams. One link where clients pick the
              service, the team member and the time. No per-seat pricing, no
              commission.
            </Text>
            <ButtonLink
              href={CTA_HREF}
              variant="white"
              color="dark"
              size="sm"
              mt="xs"
            >
              Get started free
            </ButtonLink>
          </Stack>
          <SimpleGrid
            cols={{ base: 2, sm: 4 }}
            spacing="xl"
            verticalSpacing="xl"
            className="md:col-span-2"
          >
            {footerColumns.map((column) => (
              <div key={column.title}>
                <Text c="white" fw={500} mb="sm" size="sm">
                  {column.title}
                </Text>
                <Stack gap={8}>
                  {column.links.map((link) => (
                    <AnchorLink
                      key={link.href + link.label}
                      href={link.href}
                      c="dark.1"
                      size="sm"
                      underline="hover"
                    >
                      {link.label}
                    </AnchorLink>
                  ))}
                </Stack>
              </div>
            ))}
          </SimpleGrid>
        </SimpleGrid>
        <Divider color="dark.6" my="xl" />
        <Group justify="space-between" gap="xs">
          <Text c="dark.2" size="xs">
            © {year} Teamlypro. All rights reserved.
          </Text>
          <Text c="dark.2" size="xs">
            Free forever. Setup and integration services available on request.
          </Text>
        </Group>
      </Container>
    </Box>
  );
}

export default Footer;
