import { cmsFetcher } from "@/lib/fetchers";
import { prisma } from "@/lib/prisma";
import { MetadataRoute } from "next";

type CmsDoc = { slug: string; updatedAt?: string; createdAt?: string };

/** Never let a CMS outage break the whole sitemap. */
async function getCmsDocs(
  collection: "posts" | "categories",
): Promise<CmsDoc[]> {
  try {
    const response = await cmsFetcher(`/api/${collection}`, {
      depth: "0",
      limit: "1000",
      sort: collection === "posts" ? "-createdAt" : "title",
    });
    return Array.isArray(response?.docs) ? response.docs : [];
  } catch (error) {
    console.error(`[sitemap] Could not load ${collection} from the CMS`, error);
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://teamlypro.com";

  const [posts, categories, teams] = await Promise.all([
    getCmsDocs("posts"),
    getCmsDocs("categories"),
    prisma.team.findMany({
      select: { slug: true, updatedAt: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const blogPostEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.createdAt || Date.now()),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const categoryEntries: MetadataRoute.Sitemap = categories.map((category) => ({
    url: `${baseUrl}/blog/category/${category.slug}`,
    lastModified: new Date(
      category.updatedAt || category.createdAt || Date.now(),
    ),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // Public team pages live at /{teamSlug}
  const teamEntries: MetadataRoute.Sitemap = teams.map((team) => ({
    url: `${baseUrl}/${team.slug}`,
    lastModified: team.updatedAt,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const now = new Date();
  const staticPage = (
    path: string,
    priority: number,
    changeFrequency: "daily" | "weekly" | "monthly" | "yearly",
  ): MetadataRoute.Sitemap[number] => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });

  const staticPages: MetadataRoute.Sitemap = [
    staticPage("", 1, "weekly"),
    staticPage("/pricing", 0.9, "monthly"),
    staticPage("/compare", 0.8, "monthly"),
    staticPage("/blog", 0.9, "daily"),
    staticPage("/about", 0.6, "monthly"),
    staticPage("/contact", 0.6, "yearly"),
    staticPage("/register", 0.7, "yearly"),
    staticPage("/login", 0.3, "yearly"),
    staticPage("/privacy", 0.3, "yearly"),
    staticPage("/terms", 0.3, "yearly"),
  ];

  return [
    ...staticPages,
    ...blogPostEntries,
    ...categoryEntries,
    ...teamEntries,
  ];
}
