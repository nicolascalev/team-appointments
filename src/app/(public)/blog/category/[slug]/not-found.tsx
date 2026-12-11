import BlogCard from "@/components/BlogCard";
import NotFoundView from "@/components/NotFoundView";
import { ButtonLink } from "@/components/landing/LinkComponents";
import { cmsFetcher } from "@/lib/fetchers";
import { Grid, Text } from "@mantine/core";

async function getLatestPosts() {
  try {
    const response = await cmsFetcher(`/api/posts`, {
      depth: "1",
      limit: "3",
      sort: "-createdAt",
    });
    return response.docs ?? [];
  } catch {
    // The 404 page must render even when the CMS is unreachable.
    return [];
  }
}

async function NotFound() {
  const latestPosts = await getLatestPosts();
  return (
    <NotFoundView
      tileLabel="No category"
      title="We couldn't find this category"
      description="It may have been renamed or removed. Here are our latest articles instead."
      actions={
        <>
          <ButtonLink href="/blog" size="md">
            Browse the blog
          </ButtonLink>
          <ButtonLink href="/" size="md" variant="default">
            Go to Teamlypro
          </ButtonLink>
        </>
      }
    >
      {latestPosts.length > 0 && (
        <>
          <Text fw={500} mb="md">
            Recent articles
          </Text>
          <Grid gap="md">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {latestPosts.map((post: any) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </Grid>
        </>
      )}
    </NotFoundView>
  );
}

export default NotFound;
