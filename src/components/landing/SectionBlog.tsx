import { cmsFetcher } from "@/lib/fetchers";
import { getCmsImageUrl } from "@/lib/utils";
import {
  AspectRatio,
  Card,
  Box,
  Container,
  Group,
  Image,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { IconArrowRight, IconBook } from "@tabler/icons-react";
import moment from "moment";
import { AnchorLink, ButtonLink } from "./LinkComponents";

/**
 * Posts shown on the homepage are picked like this:
 * 1. Posts in the CMS category with this slug (newest first).
 * 2. If there are fewer than POSTS_TO_SHOW, the gap is filled with the latest
 *    posts from any category (deduplicated).
 *
 * The "homepage" category doesn't exist in the CMS yet, so today this shows the
 * 2 latest posts. Create a category with the slug "homepage" in Payload and
 * add posts to it, and the homepage switches to those automatically.
 */
export const HOMEPAGE_CATEGORY_SLUG = "homepage";
const POSTS_TO_SHOW = 2;
const FALLBACK_IMAGE = "/landing/blog-fallback.webp";
/** Don't let a slow CMS hold up the homepage. */
const CMS_TIMEOUT_MS = 5000;

type CmsPost = {
  id: string | number;
  slug?: string;
  title?: string;
  publishedAt?: string;
  createdAt?: string;
  heroImage?: { url?: string; alt?: string | null } | null;
  categories?: ({ slug?: string; title?: string } | string | number)[];
};

async function fetchPosts(params: Record<string, unknown>): Promise<CmsPost[]> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () =>
        reject(new Error(`CMS request timed out after ${CMS_TIMEOUT_MS}ms`)),
      CMS_TIMEOUT_MS,
    );
  });
  try {
    const response = await Promise.race([
      cmsFetcher("/api/posts", { depth: "1", sort: "-publishedAt", ...params }),
      timeout,
    ]);
    return Array.isArray(response?.docs) ? response.docs : [];
  } finally {
    clearTimeout(timer);
  }
}

async function getHomepagePosts(): Promise<CmsPost[]> {
  try {
    // axios serializes nested params as where[categories.slug][equals]=homepage,
    // which is the Payload REST query syntax.
    const pinned = await fetchPosts({
      limit: String(POSTS_TO_SHOW),
      where: { "categories.slug": { equals: HOMEPAGE_CATEGORY_SLUG } },
    });
    if (pinned.length >= POSTS_TO_SHOW) return pinned.slice(0, POSTS_TO_SHOW);

    const latest = await fetchPosts({ limit: String(POSTS_TO_SHOW * 2) });
    const seen = new Set(pinned.map((p) => p.id));
    const filled = [...pinned, ...latest.filter((p) => !seen.has(p.id))];
    return filled.filter((p) => p.slug && p.title).slice(0, POSTS_TO_SHOW);
  } catch (error) {
    console.error("[SectionBlog] Could not load posts from the CMS", error);
    return [];
  }
}

function getCategoryTitle(post: CmsPost) {
  const category = post.categories?.find(
    (c): c is { slug?: string; title?: string } =>
      typeof c === "object" && c !== null && c.slug !== HOMEPAGE_CATEGORY_SLUG,
  );
  return category?.title ?? "Article";
}

function getImageUrl(post: CmsPost) {
  const url = post.heroImage?.url;
  return url ? getCmsImageUrl(url) : FALLBACK_IMAGE;
}

async function SectionBlog() {
  const posts = await getHomepagePosts();

  // Nothing to show (CMS down or empty): hide the section rather than break the page.
  if (posts.length === 0) return null;

  return (
    <Container size="xl" py={{ base: "4rem", sm: "6rem" }} id="blog">
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="xs">
        <Stack justify="center" align="center" px="md" py="xl" gap="sm">
          <ThemeIcon size="xl" color="indigo">
            <IconBook />
          </ThemeIcon>
          <Title
            order={2}
            fw={500}
            fz={{ base: 26, sm: 30 }}
            ta="center"
            maw={360}
          >
            Ideas for running a fully booked business
          </Title>
          <Text c="dimmed" size="sm" ta="center" maw={360}>
            Guides, product news and insights from the Teamlypro team.
          </Text>
          <ButtonLink
            href="/blog"
            variant="subtle"
            color="dark"
            rightSection={<IconArrowRight size={14} />}
          >
            View all articles
          </ButtonLink>
        </Stack>
        {posts.map((post) => (
          <AnchorLink
            key={post.id}
            href={`/blog/${post.slug}`}
            underline="never"
            c="inherit"
            className="landing-card-link block"
          >
            <Card className="landing-cream-card" h="100%" p={0}>
              <AspectRatio ratio={3 / 2}>
                <Image
                  src={getImageUrl(post)}
                  fallbackSrc={FALLBACK_IMAGE}
                  alt={post.heroImage?.alt || post.title || "Blog post"}
                />
              </AspectRatio>
              <Box p="md" pb="lg">
                <Group gap="sm">
                  <Text size="sm" fw={500}>
                    {getCategoryTitle(post)}
                  </Text>
                  {(post.publishedAt || post.createdAt) && (
                    <Text size="sm" c="dimmed">
                      {moment(post.publishedAt || post.createdAt).format(
                        "MMMM D, YYYY",
                      )}
                    </Text>
                  )}
                </Group>
                <Text size="lg" fw={500} mt={6} lineClamp={2}>
                  {post.title}
                </Text>
                <Group gap={4} mt="md" c="indigo.7">
                  <Text size="sm" fw={500} c="indigo.7">
                    Read article
                  </Text>
                  <IconArrowRight size={14} />
                </Group>
              </Box>
            </Card>
          </AnchorLink>
        ))}
      </SimpleGrid>
    </Container>
  );
}

export default SectionBlog;
