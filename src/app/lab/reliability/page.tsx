import type { Metadata } from "next";
import Link from "next/link";
import ReliabilityLab from "@/components/lab/ReliabilityLab";
import { profile } from "@/data/portfolio";
import { fallbackScenarios } from "@/lib/reliability";

export const metadata: Metadata = {
  title: "AI Reliability Lab",
  description:
    "Test real AI failure cases (missing facts, conflicting sources, and weak citations) and see how simple rules block bad answers.",
  alternates: { canonical: "/lab/reliability" },
  openGraph: {
    title: "AI Reliability Lab | Lalu Kumar",
    description:
      "Test real AI failure cases (missing facts, conflicting sources, and weak citations) and see how simple rules block bad answers.",
    url: "/lab/reliability",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Reliability Lab | Lalu Kumar",
    description:
      "Test real AI failure cases (missing facts, conflicting sources, and weak citations) and see how simple rules block bad answers.",
    images: ["/opengraph-image"],
  },
};

export default function ReliabilityPage() {
  const appJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "AI Reliability Lab",
    url: `${profile.url}/lab/reliability`,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    description:
      "Interactive demo showing how deterministic safety checks catch missing facts, contradictions, and weak citations in AI answers.",
    author: { "@id": `${profile.url}/#person` },
  }).replace(/</g, "\\u003c");
  return (
    <>
      <ReliabilityLab scenarios={fallbackScenarios} />
      <section className="shell section" aria-label="About AI reliability lab">
        <p className="eyebrow">How this lab works</p>
        <h2>Catch AI mistakes before users see them.</h2>
        <p>
          Walk through real examples where an AI lacks facts, reads conflicting
          documents, or gives weak citations, and see how clear pass/fail rules
          stop unsupported answers from going out.
        </p>
        <ul>
          <li>Clear pass/fail safety checks instead of vague confidence scores.</li>
          <li>Shows whether a mistake came from missing documents or the AI itself.</li>
          <li>Runs directly on real-world scenarios with transparent rule logic.</li>
        </ul>
        <Link href="/projects/evidence-gated-legal-drafting" className="text-link">
          Read the Evidence-Gated Legal Drafting case study ↗
        </Link>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: appJsonLd }}
      />
    </>
  );
}
