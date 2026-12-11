import {
  Accordion,
  AccordionControl,
  AccordionItem,
  AccordionPanel,
  Container,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { ButtonLink } from "./LinkComponents";
import React from "react";
import { FaqItem, homepageFaq } from "./faq";
import { CONTACT_HREF } from "./links";

function SectionFAQ({
  items = homepageFaq,
  title = "Frequently asked questions",
}: {
  items?: FaqItem[];
  title?: string;
}) {
  return (
    <div className="landing-cream" id="faq">
      <Container size="xl" py={{ base: "4rem", sm: "6rem" }}>
        <SimpleGrid
          cols={{ base: 1, md: 3 }}
          spacing={{ base: "xl", md: "4rem" }}
        >
          <Stack gap="sm" align="flex-start">
            <Text c="dimmed" size="sm">
              FAQ
            </Text>
            <Title order={2} fw={500} fz={{ base: 30, sm: 40 }} lh={1.15}>
              {title}
            </Title>
            <Text c="dimmed">
              Can&apos;t find what you&apos;re looking for? Send us a message
              and we&apos;ll get back to you.
            </Text>
            <ButtonLink
              href={CONTACT_HREF}
              color="dark.9"
              className="landing-cta"
              mt="xs"
            >
              Ask a question
            </ButtonLink>
          </Stack>
          <div className="md:col-span-2">
            <Accordion className="home-accordion" chevronPosition="right">
              {items.map((item) => (
                <AccordionItem key={item.question} value={item.question}>
                  <AccordionControl px="xs">
                    <Text fw={500}>{item.question}</Text>
                  </AccordionControl>
                  <AccordionPanel px="xs">
                    <Text c="dimmed">{item.answer}</Text>
                  </AccordionPanel>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </SimpleGrid>
      </Container>
    </div>
  );
}

export default SectionFAQ;
