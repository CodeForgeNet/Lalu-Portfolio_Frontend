import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { profile } from "@/data/portfolio";
import { getBlogPostBySlug } from "@/lib/backendProxy";
import { safeCoverImageUrl, siteBaseUrl } from "@/lib/webhookAuth";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

function safeFaqJsonLd(raw?: string): string | null {
  if (!raw) return null;
  try {
    return JSON.stringify(JSON.parse(raw)).replace(/</g, "\\u003c");
  } catch {
    return null;
  }
}

const CLOUDINARY_UPLOAD = "/image/upload/";

function cloudinaryImageVariants(url: string): string[] {
  const idx = url.indexOf(CLOUDINARY_UPLOAD);
  if (idx === -1) return [url];
  const base = url.slice(0, idx + CLOUDINARY_UPLOAD.length);
  const rest = url.slice(idx + CLOUDINARY_UPLOAD.length);
  return [
    `${base}c_fill,ar_16:9,w_1200,h_675,f_auto,q_auto/${rest}`,
    `${base}c_fill,ar_4:3,w_1200,h_900,f_auto,q_auto/${rest}`,
    `${base}c_fill,ar_1:1,w_1200,h_1200,f_auto,q_auto/${rest}`,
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
  const ogImage = cover ?? "/opengraph-image";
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

  const faqJsonLd = safeFaqJsonLd(post.seoMeta?.faqJsonLd);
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
            className="rounded-lg object-cover w-full max-w-3xl h-auto mt-6"
            sizes="(max-width: 768px) 100vw, 768px"
          />
        )}
      </header>
      <article className="prose prose-neutral dark:prose-invert max-w-3xl">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.bodyMarkdown}</ReactMarkdown>
      </article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: blogPostingJsonLd }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: faqJsonLd }}
        />
      )}
    </main>
  );
}
