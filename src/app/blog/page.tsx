import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { profile } from "@/data/portfolio";
import { getPublishedBlogPosts } from "@/lib/backendProxy";
import { safeCoverImageUrl } from "@/lib/webhookAuth";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 9;

type Props = {
  searchParams: Promise<{ page?: string }>;
};

function parsePage(raw?: string): number {
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : 1;
}

function pageHref(page: number): string {
  return page <= 1 ? "/blog" : `/blog?page=${page}`;
}

function excerpt(markdown: string): string {
  return markdown
    .replace(/[#*_`>\[\]()]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { page: rawPage } = await searchParams;
  const page = parsePage(rawPage);
  const canonical = pageHref(page);
  const title = page > 1 ? `Blog - Page ${page}` : "Blog";
  return {
    title,
    description:
      "Articles and technical notes on applied AI systems, RAG, LLM reliability, and software engineering.",
    alternates: { canonical },
    openGraph: {
      type: "website",
      title,
      description:
        "Articles and technical notes on applied AI systems, RAG, LLM reliability, and software engineering.",
      url: canonical,
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description:
        "Articles and technical notes on applied AI systems, RAG, LLM reliability, and software engineering.",
      images: ["/opengraph-image"],
    },
  };
}

export default async function BlogIndexPage({ searchParams }: Props) {
  const { page: rawPage } = await searchParams;
  const page = parsePage(rawPage);
  // ponytail: slices in memory from Redis KEYS scan; move pagination to backend when post count grows
  const posts = await getPublishedBlogPosts().catch(() => []);
  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));

  if (posts.length > 0 && page > totalPages) notFound();

  const start = (page - 1) * PAGE_SIZE;
  const items = posts.slice(start, start + PAGE_SIZE);

  const collectionJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Blog",
    name: page > 1 ? `Blog - Page ${page}` : "Blog",
    url: `${profile.url}${pageHref(page)}`,
    description:
      "Clear, practical articles on building reliable AI systems, search (RAG), testing, and full-stack software.",
    isPartOf: { "@id": `${profile.url}/#website` },
    author: { "@id": `${profile.url}/#person` },
  }).replace(/</g, "\\u003c");

  return (
    <main className="shell page-body" id="main-content" tabIndex={-1}>
      <header className="page-intro">
        <p className="eyebrow">Writing / Technical notes</p>
        <h1>
          Blog &amp;
          <br />
          <em>articles.</em>
        </h1>
        <p>
          Practical writing on AI systems, search (RAG), software reliability,
          and shipping real products, written clearly for engineers and non-technical
          readers alike.
        </p>
      </header>

      {items.length === 0 ? (
        <p>No posts published yet.</p>
      ) : (
        <div className="project-list">
          {items.map((post, index) => {
            const dateLabel = new Date(post.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            });
            const summary = post.seoMeta?.metaDescription || excerpt(post.bodyMarkdown);
            const cover = safeCoverImageUrl(post.coverImageUrl);
            return (
              <article
                key={post.id}
                className="project-row"
                style={{ "--i": index } as CSSProperties}
              >
                <div className="project-number">
                  {String(start + index + 1).padStart(2, "0")}
                </div>
                <div className="project-copy">
                  {cover && (
                    <Link href={`/blog/${post.slug}`} style={{ display: "block", marginBottom: "0.75rem" }}>
                      <Image
                        src={cover}
                        alt={post.title}
                        width={640}
                        height={360}
                        className="rounded-md object-cover aspect-video w-full h-auto"
                        sizes="(max-width: 768px) 100vw, 640px"
                      />
                    </Link>
                  )}
                  <p className="eyebrow">
                    {post.niche ? `${post.niche} / ` : ""}
                    {dateLabel}
                  </p>
                  <h3>
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                      <span aria-hidden="true"> ↗</span>
                    </Link>
                  </h3>
                  {summary && <p>{summary}</p>}
                </div>
                <div className="project-evidence">
                  <Link className="text-link" href={`/blog/${post.slug}`}>
                    Read article <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {totalPages > 1 && (
        <nav className="project-filters" aria-label="Pagination">
          {page > 1 && (
            <Link href={pageHref(page - 1)} rel="prev" className="filter-pill">
              ← Previous
            </Link>
          )}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={pageHref(p)}
              className="filter-pill"
              aria-current={p === page ? "page" : undefined}
            >
              {p}
            </Link>
          ))}
          {page < totalPages && (
            <Link href={pageHref(page + 1)} rel="next" className="filter-pill">
              Next →
            </Link>
          )}
        </nav>
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: collectionJsonLd }}
      />
    </main>
  );
}
