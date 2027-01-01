import type { Metadata } from "next";
import Link from "next/link";
import ResumeMatch from "@/components/lab/ResumeMatch";

export const metadata: Metadata = {
  title: "Resume match analyzer",
  description: "Compare a job description with Lalu's public engineering experience locally in your browser.",
  alternates: { canonical: "/lab/resume-match" },
  openGraph: {
    title: "Resume match analyzer | Lalu Kumar",
    description: "Compare a job description with Lalu's public engineering experience locally in your browser.",
    url: "/lab/resume-match",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume match analyzer | Lalu Kumar",
    description: "Compare a job description with Lalu's public engineering experience locally in your browser.",
    images: ["/opengraph-image"],
  },
};

export default function ResumeMatchPage() {
  return (
    <>
      <ResumeMatch />
      <section className="shell section" aria-label="About FitCheck">
        <p className="eyebrow">How FitCheck works</p>
        <h2>Browser-local job description matching with WASM embeddings.</h2>
        <p>
          FitCheck extracts requirements from a pasted job description and
          compares them against Lalu Kumar&apos;s public engineering experience
          entirely inside your browser using Needle WebAssembly.
        </p>
        <ul>
          <li>No Pinecone, database, cookies, or localStorage persistence.</li>
          <li>Weighted scoring separates required skills, responsibilities, and gaps.</li>
          <li>Optional cloud explanation sends only compact derived facts on click.</li>
        </ul>
        <Link href="/projects/fitcheck" className="text-link">
          Read the FitCheck case study ↗
        </Link>
      </section>
    </>
  );
}
