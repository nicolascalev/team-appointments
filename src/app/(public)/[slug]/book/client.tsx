"use client";

import BookingServiceConfirm from "@/components/BookingServiceConfirm";
import BookingServiceDateInput from "@/components/BookingServiceDateInput";
import BookingServiceMembersToggle from "@/components/BookingServiceMembersToggle";
import BookingServiceSlots from "@/components/BookingServiceSlots";
import { BookingService } from "@/lib/types";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  Container,
  Divider,
  Flex,
  Grid,
  GridCol,
  Group,
  List,
  Modal,
  Stack,
  Text,
} from "@mantine/core";
import {
  IconAlertCircle,
  IconChevronLeft,
  IconWorld,
} from "@tabler/icons-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { timeZoneLabel } from "@/lib/timezone";

type BookingTeam = BookingService["team"];

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/** "13:30" -> "1:30 PM" (wall-clock string, no timezone conversion). */
function prettyHour(hour: string) {
  const [h, m] = hour.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m || 0).padStart(2, "0")} ${suffix}`;
}

function TeamItem({ team }: { team: BookingTeam }) {
  return (
    <Group>
      <Avatar src={team.avatarUrl}>{team.name.slice(0, 2)}</Avatar>
      <div>
        <Text fw={500}>{team.name}</Text>
        <Text size="sm" c="dimmed">
          {team.category}
        </Text>
      </div>
    </Group>
  );
}

function TimeZoneNote({ team }: { team: BookingTeam }) {
  return (
    <Group gap={6} wrap="nowrap">
      <IconWorld size={14} color="var(--mantine-color-dimmed)" />
      <Text size="xs" c="dimmed">
        All times are in {team.name}&apos;s local time:{" "}
        {timeZoneLabel(team.timezone)}
      </Text>
    </Group>
  );
}

function TeamAvailability({ team }: { team: BookingTeam }) {
  return (
    <>
      <Text fw={500}>Business hours</Text>
      <TimeZoneNote team={team} />
      <div>
        {team.businessHours.map((availability) => (
          <Text key={availability.id} size="sm" c="dimmed">
            {WEEKDAYS[availability.dayOfWeek]}:{" "}
            {prettyHour(availability.openTime)} -{" "}
            {prettyHour(availability.closeTime)}
          </Text>
        ))}
      </div>
      <Divider />
      <Text fw={500}>Member availability</Text>
      {team.members.map((member) => (
        <div key={member.id}>
          <Text size="sm" fw={500}>
            {member.user.name}
          </Text>
          {member.availability.map((availability) => (
            <Text key={availability.id} size="sm" c="dimmed">
              {WEEKDAYS[availability.dayOfWeek]}:{" "}
              {prettyHour(availability.startTime)} -{" "}
              {prettyHour(availability.endTime)}
            </Text>
          ))}
        </div>
      ))}
    </>
  );
}

function BookServiceClient({
  service,
  slug,
  minDateKey,
  initialDate,
}: {
  service: BookingService;
  slug: string;
  minDateKey: string;
  /** ?date= from the URL, read on the server so the first render matches. */
  initialDate: string | null;
}) {
  // State for selected slot
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [slotsLoading, setSlotsLoading] = useState(false);

  // State to track URL parameters
  const [urlParams, setUrlParams] = useState({
    date: undefined as string | undefined,
    employeeIds: undefined as string[] | undefined,
  });

  // State to track loaded slots
  const [loadedSlots, setLoadedSlots] = useState<string[]>([]);

  // State for modal
  const [availabilityModalOpened, setAvailabilityModalOpened] = useState(false);

  // Update URL parameters when they change
  useEffect(() => {
    const updateParams = () => {
      const searchParams = new URLSearchParams(window.location.search);
      const date = searchParams.get("date") || undefined;
      const members = searchParams.get("members");
      const employeeIds = members ? members.split(",") : undefined;

      setUrlParams({ date, employeeIds });
    };

    // Initial update
    updateParams();

    // Listen for URL changes
    const handleUrlChange = () => updateParams();
    window.addEventListener("popstate", handleUrlChange);

    // Custom event for URL updates (from our components)
    const handleUrlUpdate = () => updateParams();
    window.addEventListener("urlUpdated", handleUrlUpdate);

    return () => {
      window.removeEventListener("popstate", handleUrlChange);
      window.removeEventListener("urlUpdated", handleUrlUpdate);
    };
  }, []);

  // Handle slot selection
  const handleSlotChange = (slot: string | null) => {
    setSelectedSlot(slot);
  };

  // Handle slots change
  const handleSlotsChange = (slots: string[]) => {
    setLoadedSlots(slots);
  };

  const hasAvailabilityError =
    !slotsLoading &&
    urlParams.employeeIds?.length &&
    urlParams.date &&
    loadedSlots.length === 0;


  return (
    <Container py="xl" size="lg">
      <Button
        component={Link}
        href={`/${slug}`}
        leftSection={<IconChevronLeft size={14} />}
        variant="default"
        mb="xl"
      >
        Back
      </Button>
      <Grid gap={{ base: "md", md: "xl" }}>
        <GridCol
          span={{ base: 0, md: 4 }}
          display={{ base: "none", md: "block" }}
        >
          <Stack>
            <TeamItem team={service.team} />
            <Divider />
            <TeamAvailability team={service.team} />
          </Stack>
        </GridCol>
        <GridCol span={{ base: 12, md: 8 }}>
          <Flex direction="column" gap="md">
            <Box display={{ base: "block", md: "none" }}>
              <TeamItem team={service.team} />
            </Box>
            <Text fw={500}>Book service</Text>
            {!service.isActive && (
              <Alert
                title="Service is not active"
                color="red"
                icon={<IconAlertCircle size={16} />}
              >
                This service is not active and cannot be booked.
              </Alert>
            )}
            <Card withBorder>
              <Flex direction="column" gap="xs">
                <Text fw={500}>
                  {service.name}
                  {service.category && (
                    <>
                      <br />
                      <Text component="span" size="xs" c="indigo">
                        {service.category}
                      </Text>
                    </>
                  )}
                </Text>
                <Text size="sm" c="dimmed">
                  {service.description}
                </Text>
                <Group justify="space-between">
                  <Text size="sm" c="dimmed">
                    {service.price} {service.currencyCode} - {service.duration}{" "}
                    minutes
                  </Text>
                </Group>
              </Flex>
            </Card>
            <Flex direction="column" gap="md">
              <Flex direction="column" gap="md">
                <Group wrap="nowrap">
                  <Text fw={500} size="sm">
                    Team member
                  </Text>
                  <Button
                    variant="default"
                    size="xs"
                    display={{ base: "block", md: "none" }}
                    onClick={() => setAvailabilityModalOpened(true)}
                  >
                    View availability
                  </Button>
                </Group>
                {service.team.members.length > 0 ? (
                  <BookingServiceMembersToggle
                    members={service.team.members}
                    defaultSelectedMembers={service.team.members}
                  />
                ) : (
                  <Text size="sm" c="dimmed">
                    No team members are available to book this service at the
                    moment.
                  </Text>
                )}
              </Flex>
              {hasAvailabilityError && (
                <Alert
                  title="No availability"
                  color="orange"
                  icon={<IconAlertCircle size={16} />}
                >
                  No availability found for the selected date and team member.
                  <List size="sm" listStyleType="disc">
                    <List.Item>
                      The selected members may not be scheduled to work on the
                      selected date.
                    </List.Item>
                    <List.Item>
                      The selected members may have approved time off for the
                      selected date.
                    </List.Item>
                  </List>
                </Alert>
              )}
              <div>
                <BookingServiceDateInput
                  minDate={minDateKey}
                  initialDate={initialDate}
                  businessHours={service.team.businessHours}
                />
              </div>
              <div>
                <BookingServiceSlots
                  service={service}
                  selectedSlot={selectedSlot}
                  onSlotChange={handleSlotChange}
                  onSlotsChange={handleSlotsChange}
                  onLoadingChange={setSlotsLoading}
                />
              </div>
              <TimeZoneNote team={service.team} />
            </Flex>
            <Group justify="flex-end" mt="xl">
              <BookingServiceConfirm
                service={service}
                selectedSlot={selectedSlot}
                selectedMembers={service.team.members.filter((m) =>
                  urlParams.employeeIds?.includes(m.id)
                )}
              />
            </Group>
          </Flex>
        </GridCol>
      </Grid>

      <Modal
        opened={availabilityModalOpened}
        onClose={() => setAvailabilityModalOpened(false)}
        title="Team Availability"
        size="md"
      >
        <Stack>
          <TeamAvailability team={service.team} />
          <Group justify="flex-end">
            <Button
              variant="default"
              size="xs"
              onClick={() => setAvailabilityModalOpened(false)}
            >
              Close
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Container>
  );
}

export default BookServiceClient;
