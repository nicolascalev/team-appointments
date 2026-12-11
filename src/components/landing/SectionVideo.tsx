"use client";

import {
  ActionIcon,
  AspectRatio,
  Box,
  Button,
  Center,
  Group,
  Modal,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconMovie, IconPlayerPlay } from "@tabler/icons-react";
import Link from "next/link";
import { useState } from "react";
import { CTA_HREF } from "./links";

/**
 * Product demo video. The file doesn't exist yet: drop it at
 * public/landing/teamlypro-demo.mp4 and it starts working. Until then, the
 * modal shows a "coming soon" state when the video fails to load.
 */
const DEMO_VIDEO_SRC = "/landing/teamlypro-demo.mp4";

function SectionVideo() {
  const [opened, { open, close }] = useDisclosure(false);
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <Box p={{ base: "xs", sm: "md" }} id="how-it-works">
      <Box
        pos="relative"
        className="overflow-hidden rounded-md bg-[#141414]"
        mih={{ base: 460, sm: 560 }}
        style={{
          backgroundImage: "url(/landing/video-poster.webp)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="landing-video-overlay absolute inset-0" />
        <Center
          pos="absolute"
          inset={0}
          display={{ base: "none", sm: "flex" }}
          // Above the bottom text/buttons row (which spans the full width and
          // would otherwise swallow clicks on the lower part of the button).
          // The layer itself ignores clicks; only the button receives them.
          style={{ pointerEvents: "none", zIndex: 1 }}
        >
          <ActionIcon
            size={84}
            radius="100%"
            variant="white"
            color="dark"
            style={{ pointerEvents: "auto" }}
            onClick={open}
            aria-label="Play the Teamlypro demo video"
          >
            <IconPlayerPlay size={34} />
          </ActionIcon>
        </Center>
        <Group
          pos="absolute"
          bottom={0}
          left={0}
          right={0}
          align="end"
          justify="space-between"
          p={{ base: "lg", md: "2.5rem" }}
          gap="lg"
        >
          <Stack maw={520} gap="xs">
            <Text c="gray.4" size="sm">
              See how it works
            </Text>
            <Title
              order={2}
              c="white"
              fw={500}
              fz={{ base: 26, md: 36 }}
              lh={1.15}
            >
              From sign-up to your first booking, in one short video
            </Title>
            <Text c="gray.3">
              Watch a studio create its team, add services and staff, set
              opening hours and share its booking link. Then see what clients
              see when they book.
            </Text>
          </Stack>
          <Group gap="sm" wrap="nowrap">
            <Button
              variant="subtle"
              color="gray.1"
              leftSection={<IconPlayerPlay size={16} />}
              onClick={open}
            >
              Watch video
            </Button>
            <Button
              component={Link}
              href={CTA_HREF}
              variant="white"
              color="dark"
            >
              Get started free
            </Button>
          </Group>
        </Group>
      </Box>

      <Modal
        opened={opened}
        onClose={close}
        size="xl"
        centered
        title="Teamlypro in action"
        padding="md"
      >
        {videoFailed ? (
          <AspectRatio ratio={16 / 9}>
            <Center className="landing-cream rounded-sm">
              <Stack align="center" gap="xs" p="lg" ta="center">
                <ThemeIcon size="xl" color="dark.9">
                  <IconMovie size={22} />
                </ThemeIcon>
                <Text fw={500}>Video coming soon</Text>
                <Text size="sm" c="dimmed" maw={380}>
                  We&apos;re recording a proper walkthrough. In the meantime,
                  the fastest way to see Teamlypro is to try it. It&apos;s free.
                </Text>
                <Button component={Link} href={CTA_HREF} color="dark.9" mt="xs">
                  Get started free
                </Button>
              </Stack>
            </Center>
          </AspectRatio>
        ) : (
          <AspectRatio ratio={16 / 9}>
            <video
              src={DEMO_VIDEO_SRC}
              poster="/landing/video-poster.webp"
              controls
              autoPlay
              playsInline
              preload="metadata"
              onError={() => setVideoFailed(true)}
              style={{ borderRadius: 4, background: "#141414" }}
            >
              Your browser doesn&apos;t support embedded videos.
            </video>
          </AspectRatio>
        )}
      </Modal>
    </Box>
  );
}

export default SectionVideo;
