import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { profile } from "@/data/portfolio";

export type BlogSeoMeta = {
  metaTitle?: string;
  metaDescription?: string;
  slug?: string;
  faqJsonLd?: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  bodyMarkdown: string;
  sourceUrl: string | null;
  coverImageUrl?: string | null;
  niche: string;
  seoMeta: BlogSeoMeta | null;
  status: "PUBLISHED" | "DRAFT" | "DELETED";
  idempotencyKey: string | null;
  createdAt: string;
  updatedAt: string;
};

export function safeCoverImageUrl(value?: string | null): string | null {
  if (!value) return null;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" && parsed.hostname === "res.cloudinary.com"
      ? parsed.toString()
      : null;
  } catch {
    return null;
  }
}

function safeEqual(left: string, right: string): boolean {
  const a = createHash("sha256").update(left).digest();
  const b = createHash("sha256").update(right).digest();
  return timingSafeEqual(a, b);
}

export function verifyLinkPulseWebhook(request: Request, rawBody: string): Response | null {
  const secret = process.env.PORTFOLIO_WEBHOOK_SECRET;
  if (!secret) {
    return Response.json({ error: "Webhook secret is not configured." }, { status: 503 });
  }

  const auth = request.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!token || !safeEqual(token, secret)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const providedSig = request.headers.get("x-linkpulse-signature") || "";
  const expectedSig = `sha256=${createHmac("sha256", secret).update(rawBody).digest("hex")}`;
  if (!providedSig || !safeEqual(providedSig, expectedSig)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  return null;
}

export function siteBaseUrl(): string {
  return (process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || profile.url).replace(/\/$/, "");
}

export function toWebhookPostResponse(post: BlogPost) {
  return {
    externalPostId: post.id,
    slug: post.slug,
    canonicalUrl: `${siteBaseUrl()}/blog/${post.slug}`,
    status: post.status,
  };
}
