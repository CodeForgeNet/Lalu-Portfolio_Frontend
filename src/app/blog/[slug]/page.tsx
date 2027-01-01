import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ShareBar } from "@/components/ShareBar";
import { profile } from "@/data/portfolio";
import { getBlogPostBySlug } from "@/lib/backendProxy";
import { safeCoverImageUrl, siteBaseUrl } from "@/lib/webhookAuth";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

const CLOUDINARY_UPLOAD = "/image/upload/";

function cloudinaryTransform(url: string, transform: string): string {
  const idx = url.indexOf(CLOUDINARY_UPLOAD);
  if (idx === -1) return url;
  return `${url.slice(0, idx + CLOUDINARY_UPLOAD.length)}${transform}/${url.slice(idx + CLOUDINARY_UPLOAD.length)}`;
}

function cloudinaryImageVariants(url: string): string[] {
  return [
    cloudinaryTransform(url, "c_fill,g_auto,ar_16:9,w_1200,h_675,f_auto,q_auto"),
    cloudinaryTransform(url, "c_fill,g_auto,ar_4:3,w_1200,h_900,f_auto,q_auto"),
    cloudinaryTransform(url, "c_fill,g_auto,ar_1:1,w_1200,h_1200,f_auto,q_auto"),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug).catch(() => null);
  if (!post) {
    return {
      title: "Post not found",
      robots: { index: false },
      alternates: { canonical: null },
    };
  }
  const title = post.seoMeta?.metaTitle || post.title;
  const description =
    post.seoMeta?.metaDescription ||
    post.bodyMarkdown.replace(/[#*_`>\[\]()]/g, "").trim().slice(0, 160);
  const cover = safeCoverImageUrl(post.coverImageUrl);
  const ogImage = cover
    ? cloudinaryTransform(cover, "c_fill,g_auto,w_1200,h_630,cs_srgb/f_jpg,q_auto")
    : "/opengraph-image";
  return {
    title,
    description,
    robots: { index: true, follow: true, "max-image-preview": "large" },
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/blog/${post.slug}`,
      publishedTime: post.createdAt,
      modifiedTime: post.updatedAt,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug).catch(() => null);
  if (!post) notFound();

  const cover = safeCoverImageUrl(post.coverImageUrl);
  const canonicalUrl = `${siteBaseUrl()}/blog/${post.slug}`;
  const description =
    post.seoMeta?.metaDescription ||
    post.bodyMarkdown.replace(/[#*_`>\[\]()]/g, "").trim().slice(0, 160);
  const blogPostingJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description,
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        datePublished: post.createdAt,
        dateModified: post.updatedAt,
        ...(cover ? { image: cloudinaryImageVariants(cover) } : {}),
        author: {
          "@type": "Person",
          "@id": `${profile.url}/#person`,
          name: profile.name,
          url: profile.url,
        },
        publisher: {
          "@type": "Person",
          "@id": `${profile.url}/#person`,
          name: profile.name,
          url: profile.url,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteBaseUrl() },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${siteBaseUrl()}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: canonicalUrl },
        ],
      },
    ],
  }).replace(/</g, "\\u003c");
  const dateLabel = new Date(post.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <main className="shell page-body" id="main-content" tabIndex={-1}>
      <div className="max-w-3xl mx-auto bg-[var(--color-bg)] border border-[var(--color-border)] rounded-2xl px-6 sm:px-10 py-8 sm:py-12">
        <header className="page-intro">
            <Link href="/blog" className="text-link">
              ← Blog
            </Link>
            <p className="eyebrow">
              {post.niche ? `${post.niche} / ` : ""}
              {dateLabel}
            </p>
            <h1>{post.title}</h1>
            {post.sourceUrl && (
              <p>
                <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                  Original source ↗
                </a>
              </p>
            )}
            {cover && (
              <Image
                src={cover}
                alt={post.title}
                width={1200}
                height={675}
                priority
                fetchPriority="high"
                className="rounded-lg object-cover w-full h-auto mt-6"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            )}
          </header>
          <article
            className="prose max-w-none"
            style={
              {
                "--tw-prose-body": "var(--color-text)",
                "--tw-prose-headings": "var(--color-text)",
                "--tw-prose-lead": "var(--color-text-muted)",
                "--tw-prose-links": "var(--color-accent)",
                "--tw-prose-bold": "var(--color-text)",
                "--tw-prose-counters": "var(--color-text-muted)",
                "--tw-prose-bullets": "var(--color-accent)",
                "--tw-prose-hr": "var(--color-border)",
                "--tw-prose-quotes": "var(--color-text)",
                "--tw-prose-quote-borders": "var(--color-accent)",
                "--tw-prose-captions": "var(--color-text-muted)",
                "--tw-prose-code": "var(--color-text)",
                "--tw-prose-pre-code": "var(--color-text)",
                "--tw-prose-pre-bg": "var(--color-surface-2)",
                "--tw-prose-th-borders": "var(--color-border)",
                "--tw-prose-td-borders": "var(--color-border)",
              } as React.CSSProperties
            }
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.bodyMarkdown}</ReactMarkdown>
          </article>
          <ShareBar url={canonicalUrl} title={post.title} />
          <aside className="evidence-note mt-10">
            <p className="eyebrow">Written by {profile.name} · {profile.role}</p>
            <p>
              I build reliable AI products, search (RAG) pipelines, and full-stack
              web apps. Explore real case studies or test live demos in the lab.
            </p>
            <div className="hero-actions">
              <Link href="/lab" className="button-primary">
                Try the AI lab <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/projects" className="text-link">
                View case studies ↗
              </Link>
              <Link href="/about" className="text-link">
                About &amp; resume ↗
              </Link>
            </div>
          </aside>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: blogPostingJsonLd }}
      />
    </main>
  );
}
