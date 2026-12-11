import BlogCard from "@/components/BlogCard";
import BlogPagination from "@/components/BlogPagination";
import { cmsFetcher } from "@/lib/fetchers";
import { getCmsImageUrl } from "@/lib/utils";
import {
  Anchor,
  AspectRatio,
  Container,
  Divider,
  Grid,
  GridCol,
  Group,
  Image,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import moment from "moment";

const LATEST_PAGE_SIZE = 9;

async function getFeaturedPosts() {
  const response = await cmsFetcher(`/api/posts`, {
    depth: "1",
    limit: "6",
    where: {
      'categories.slug': {
        contains: "Featured",
      },
    },
    sort: "-createdAt",
  });
  return response.docs;
}

async function getLatestPosts(page: number) {
  // Payload paginates natively: `limit` + `page` in, `docs`, `page` and
  // `totalPages` out. Requesting a page past the end returns empty `docs`.
  const response = await cmsFetcher(`/api/posts`, {
    depth: "1",
    limit: String(LATEST_PAGE_SIZE),
    page: String(page),
    sort: "-createdAt",
  });
  return {
    docs: response.docs,
    page: response.page as number,
    totalPages: response.totalPages as number,
  };
}

function parsePage(value: string | string[] | undefined) {
  const page = Number(Array.isArray(value) ? value[0] : value);
  return Number.isInteger(page) && page > 0 ? page : 1;
}

async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const requestedPage = parsePage((await searchParams).page);
  const [posts, latest] = await Promise.all([
    getFeaturedPosts(),
    getLatestPosts(requestedPage),
  ]);
  const firstFeaturedPost = posts[0];
  const restFeaturedPosts = posts.slice(1);
  const latestPosts = latest.docs;

  return (
    <div>
      <Container size="xl" py={{ base: "4rem", sm: "6rem" }}>
        <Title order={1} fw={500}>
          News & Insight
        </Title>
        <Text mb="xl">
          Read the latest product updates, company news, and industry insight.
        </Text>
        <Grid gap="md">
          <GridCol span={{ base: 12, md: 8 }}>
            {firstFeaturedPost && (
              <Anchor
                href={`/blog/${firstFeaturedPost.slug}`}
                c="inherit"
                underline="never"
              >
                <AspectRatio ratio={3 / 2} mx="auto">
                  <Image
                    src={getCmsImageUrl(firstFeaturedPost.heroImage.url)}
                    alt="Blog 1"
                    radius="md"
                  />
                </AspectRatio>
                <div className="flex gap-4 my-4">
                  <Text fw={500}>{firstFeaturedPost.categories[0].title}</Text>
                  <Text>
                    {moment(firstFeaturedPost.createdAt).format("MMMM D, YYYY")}
                  </Text>
                </div>
                <Title order={2} fw={500} maw={700}>
                  {firstFeaturedPost.title}
                </Title>
              </Anchor>
            )}
          </GridCol>
          <GridCol span={{ base: 12, md: 4 }} mt={{ base: "xl", md: 0 }}>
            <Stack>
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {restFeaturedPosts.map((post: any, index: number) => (
                <div key={post.id}>
                  <Anchor
                    href={`/blog/${post.slug}`}
                    c="inherit"
                    underline="never"
                  >
                    <Group align="center" gap="sm" wrap="nowrap">
                      <AspectRatio ratio={3 / 2} className="w-1/3">
                        <Image
                          src={getCmsImageUrl(post.heroImage.url)}
                          alt="Blog 2"
                          radius="sm"
                        />
                      </AspectRatio>
                      <Text fw={600} size="sm" className="w-2/3">
                        {post.title}
                      </Text>
                    </Group>
                  </Anchor>
                  {index < restFeaturedPosts.length - 1 && <Divider mt="md" />}
                </div>
              ))}
            </Stack>
          </GridCol>
        </Grid>
      </Container>
      <Container size="xl" py={{ base: "4rem", sm: "6rem" }} id="latest">
        <Title order={2} fw={500} mb="xl">
          Latest articles
        </Title>
        {latestPosts.length > 0 ? (
          <Grid gap="md">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {latestPosts.map((post: any) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </Grid>
        ) : (
          <Text c="dimmed">
            There are no articles on this page.{" "}
            <Anchor href="/blog#latest">Back to the latest articles</Anchor>
          </Text>
        )}
        <BlogPagination
          total={latest.totalPages}
          value={Math.min(requestedPage, Math.max(latest.totalPages, 1))}
        />
      </Container>
    </div>
  );
}

export default BlogPage;
