import type { Metadata } from "next";
import Link from "next/link";
import ReliabilityLab from "@/components/lab/ReliabilityLab";
import { fallbackScenarios } from "@/lib/reliability";

export const metadata: Metadata = {
  title: "AI reliability lab",
  description: "Break curated RAG failure cases and inspect transparent guardrail checks.",
  alternates: { canonical: "/lab/reliability" },
  openGraph: {
    title: "AI reliability lab | Lalu Kumar",
    description: "Break curated RAG failure cases and inspect transparent guardrail checks.",
    url: "/lab/reliability",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI reliability lab | Lalu Kumar",
    description: "Break curated RAG failure cases and inspect transparent guardrail checks.",
    images: ["/opengraph-image"],
  },
};

export default function ReliabilityPage() {
  return (
    <>
      <ReliabilityLab scenarios={fallbackScenarios} />
      <section className="shell section" aria-label="About AI reliability lab">
        <p className="eyebrow">How this lab works</p>
        <h2>Inspect failure modes before shipping guardrails.</h2>
        <p>
          Explore curated retrieval-augmented generation (RAG) failure scenarios
          to see how missing evidence, contradictions, and weak citations affect
          LLM answers and how deterministic checks block unsupported output.
        </p>
        <ul>
          <li>Deterministic pass/fail guardrail states instead of vague scores.</li>
          <li>Separates retrieval gaps from generation errors.</li>
          <li>Runs directly on curated scenarios with transparent rule logic.</li>
        </ul>
        <Link href="/projects/evidence-gated-legal-drafting" className="text-link">
          Read the Evidence-Gated Legal Drafting case study ↗
        </Link>
      </section>
    </>
  );
}
