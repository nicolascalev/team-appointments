import {
  Container,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { ButtonLink } from "./LinkComponents";
import React from "react";
import { CONTACT_HREF, CTA_HREF } from "./links";

const steps = [
  {
    title: "Create your team",
    text: "Add your business name, a short bio, location, contact details and timezone, and pick the address of your booking page.",
  },
  {
    title: "Add your services",
    text: "Name, duration, buffer time, price and currency, plus which team members can perform each one.",
  },
  {
    title: "Invite your team and set hours",
    text: "Send email invites, set business hours and each person's working hours, and block off holidays.",
  },
  {
    title: "Share your booking link",
    text: "Put teamlypro.com/your-studio in your Instagram bio, Google profile, website or messages. Bookings start landing in your calendar.",
  },
];

function SectionSteps() {
  return (
    <div
      id="get-started"
      style={{
        background: "linear-gradient(to bottom, #fff 0%, #F6F4F1 100%)",
      }}
    >
      <Container size="xl" py={{ base: "4rem", sm: "6rem" }}>
        <SimpleGrid
          cols={{ base: 1, md: 2 }}
          spacing={{ base: "2.5rem", md: "4rem" }}
        >
          <Stack gap="sm" className="md:sticky md:top-24 self-start">
            <Text c="dimmed" size="sm">
              Quick setup
            </Text>
            <Title order={2} fw={500} fz={{ base: 30, sm: 40 }} lh={1.15}>
              Take your first online booking today
            </Title>
            <Text size="lg" c="dimmed">
              Teamlypro feels familiar from the first click. Four steps and your
              clients can book any team member, any time, without a single phone
              call.
            </Text>
            <Text>
              Rather not do it yourself? We&apos;ll set everything up for you as
              a paid service, and the software stays free.
            </Text>
            <Group gap="sm" mt="xs">
              <ButtonLink
                href={CTA_HREF}
                color="dark.9"
                className="landing-cta"
              >
                Get started free
              </ButtonLink>
              <ButtonLink href={CONTACT_HREF} variant="default">
                Have us set it up
              </ButtonLink>
            </Group>
          </Stack>
          <Stack gap={0}>
            {steps.map((step, index) => (
              <Step
                key={step.title}
                number={index + 1}
                title={step.title}
                text={step.text}
                last={index === steps.length - 1}
              />
            ))}
          </Stack>
        </SimpleGrid>
      </Container>
    </div>
  );
}

export default SectionSteps;

function Step({
  number,
  title,
  text,
  last,
}: {
  number: number;
  title: string;
  text: string;
  last: boolean;
}) {
  return (
    <div className="flex flex-nowrap gap-4">
      <div className="flex flex-col items-center w-2 pt-[6px]">
        <div className="h-2 w-2 shrink-0 bg-[#141414] rounded-full mb-3" />
        {!last && (
          <div className="flex justify-center w-full grow">
            <div className="w-px bg-[#b8b8b8] h-full" />
          </div>
        )}
      </div>
      <div className={last ? "pb-0" : "pb-10"}>
        <Text c="dimmed" size="sm">
          STEP {number}
        </Text>
        <Text fw={500} size="lg">
          {title}
        </Text>
        <Text c="dimmed" mt={4}>
          {text}
        </Text>
      </div>
    </div>
  );
}
