import type { Metadata } from "next";
import Link from "next/link";
import Workbench from "@/components/lab/Workbench";
import { profile } from "@/data/portfolio";
import recordedData from "@/data/lab/recorded-run.json";
import bundledCorpus from "@/data/lab/corpus.json";
import type { Corpus, Run } from "@/lib/lab/types";
export const metadata: Metadata = {
  title: "Document Investigation",
  description:
    "See which paragraphs an AI read before answering, trace citations back to the original document, and compare answers when sources change.",
  alternates: { canonical: "/lab/documents" },
  openGraph: {
    title: "Document Investigation | Lalu Kumar",
    description:
      "See which paragraphs an AI read before answering, trace citations back to the original document, and compare answers when sources change.",
    url: "/lab/documents",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Document Investigation | Lalu Kumar",
    description:
      "See which paragraphs an AI read before answering, trace citations back to the original document, and compare answers when sources change.",
    images: ["/opengraph-image"],
  },
};
export default function DocumentsPage() {
  const appJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Document Investigation Workbench",
    url: `${profile.url}/lab/documents`,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    description:
      "Interactive tool to inspect which document passages an AI retrieves and compare answers when sources change.",
    author: { "@id": `${profile.url}/#person` },
  }).replace(/</g, "\\u003c");
  return (
    <>
      <Workbench
        corpus={bundledCorpus as Corpus}
        recorded={recordedData.run as Run | null}
      />
      <section className="shell section" aria-label="About document investigation">
        <p className="eyebrow">How this works</p>
        <h2>Every answer shows its exact source.</h2>
        <p>
          Ask a question against a sample set of documents. You can see every
          paragraph the AI picked, turn sources on or off, and compare the new
          answer side by side, with no hidden guesswork.
        </p>
        <ul>
          <li>Fresh search on every live run using only the documents you select.</li>
          <li>No hidden answer cache or unrelated fallback text.</li>
          <li>Saved runs replay instantly without extra AI API calls.</li>
        </ul>
        <Link href="/projects/document-investigation" className="text-link">
          Read the Document Investigation case study ↗
        </Link>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: appJsonLd }}
      />
    </>
  );
}
