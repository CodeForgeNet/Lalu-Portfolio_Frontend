import type { Metadata } from "next";
import Link from "next/link";
import Workbench from "@/components/lab/Workbench";
import recordedData from "@/data/lab/recorded-run.json";
import bundledCorpus from "@/data/lab/corpus.json";
import type { Corpus, Run } from "@/lib/lab/types";
export const metadata: Metadata = {
  title: "Document investigation",
  description:
    "Inspect retrieval, follow answer citations to their source, and compare what happens when the evidence changes.",
  alternates: { canonical: "/lab/documents" },
  openGraph: {
    title: "Document investigation | Lalu Kumar",
    description:
      "Inspect retrieval, follow answer citations to their source, and compare what happens when the evidence changes.",
    url: "/lab/documents",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Document investigation | Lalu Kumar",
    description:
      "Inspect retrieval, follow answer citations to their source, and compare what happens when the evidence changes.",
    images: ["/opengraph-image"],
  },
};
export default function DocumentsPage() {
  return (
    <>
      <Workbench
        corpus={bundledCorpus as Corpus}
        recorded={recordedData.run as Run | null}
      />
      <section className="shell section" aria-label="About document investigation">
        <p className="eyebrow">How this workbench works</p>
        <h2>Traceable retrieval, no hidden fallback.</h2>
        <p>
          This interactive RAG workbench runs against a prepared document corpus
          so you can inspect retrieved passages, trace citations back to source
          offsets, exclude documents, and compare answers side by side.
        </p>
        <ul>
          <li>Fresh retrieval per live run with explicit document-ID filters.</li>
          <li>No semantic answer cache or hidden resume fallback.</li>
          <li>Recorded event logs replay locally without extra model calls.</li>
        </ul>
        <Link href="/projects/document-investigation" className="text-link">
          Read the Document Investigation case study ↗
        </Link>
      </section>
    </>
  );
}
