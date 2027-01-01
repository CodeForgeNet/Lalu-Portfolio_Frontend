import { profile } from "@/data/portfolio";
import { getPublishedBlogPosts } from "@/lib/backendProxy";

export const dynamic = "force-dynamic";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Fail-soft RSS 2.0 feed for readers, aggregators, and AI crawlers.
export async function GET() {
  const posts = await getPublishedBlogPosts().catch(() => []);

  const items = posts
    .map((post) => {
      const url = `${profile.url}/blog/${post.slug}`;
      const description =
        post.seoMeta?.metaDescription ||
        post.bodyMarkdown.replace(/[#*_`>\[\]()]/g, "").replace(/\s+/g, " ").trim().slice(0, 200);
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <pubDate>${new Date(post.createdAt).toUTCString()}</pubDate>`,
        `      <description>${escapeXml(description)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(profile.name)} — Blog</title>
    <link>${escapeXml(profile.url)}/blog</link>
    <description>${escapeXml(profile.description)}</description>
    <language>en-us</language>
    <atom:link href="${escapeXml(profile.url)}/feed.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=3600",
    },
  });
}
