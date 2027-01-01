import type { MetadataRoute } from "next";
import { profile, studies } from "@/data/portfolio";
import { getPublishedBlogPosts } from "@/lib/backendProxy";

export const dynamic = "force-dynamic";

const SITE_UPDATED = new Date("2027-01-01");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = [
    "",
    "/projects",
    "/blog",
    "/about",
    "/lab",
    "/lab/documents",
    "/lab/reliability",
    "/lab/resume-match",
    ...studies.map((study) => `/projects/${study.slug}`),
  ].map((path) => ({
    url: `${profile.url}${path}`,
    lastModified: SITE_UPDATED,
  }));

  // ponytail: fail-soft so builds succeed when backend/Redis is offline
  const blogEntries: MetadataRoute.Sitemap = await getPublishedBlogPosts()
    .then((posts) =>
      posts.map((post) => ({
        url: `${profile.url}/blog/${post.slug}`,
        lastModified: post.updatedAt,
      }))
    )
    .catch(() => []);

  return [...staticPaths, ...blogEntries];
}
