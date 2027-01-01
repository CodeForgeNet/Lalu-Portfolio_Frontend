import type { Metadata } from "next";
import Link from "next/link";
import ResumeMatch from "@/components/lab/ResumeMatch";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "FitCheck: Private Job Match",
  description:
    "Paste a job description to see matching skills, gaps, and interview questions against Lalu Kumar’s experience, processed privately inside your browser.",
  alternates: { canonical: "/lab/resume-match" },
  openGraph: {
    title: "FitCheck: Private Job Match | Lalu Kumar",
    description:
      "Paste a job description to see matching skills, gaps, and interview questions against Lalu Kumar’s experience, processed privately inside your browser.",
    url: "/lab/resume-match",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "FitCheck: Private Job Match | Lalu Kumar",
    description:
      "Paste a job description to see matching skills, gaps, and interview questions against Lalu Kumar’s experience, processed privately inside your browser.",
    images: ["/opengraph-image"],
  },
};

export default function ResumeMatchPage() {
  const appJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FitCheck: Private Job Description Matcher",
    url: `${profile.url}/lab/resume-match`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    description:
      "Browser-local tool that compares a pasted job description against Lalu Kumar's public engineering experience with no server storage.",
    author: { "@id": `${profile.url}/#person` },
  }).replace(/</g, "\\u003c");
  return (
    <>
      <ResumeMatch />
      <section className="shell section" aria-label="About FitCheck">
        <p className="eyebrow">How FitCheck works</p>
        <h2>Private job matching. Your text never leaves your browser.</h2>
        <p>
          FitCheck pulls the key requirements out of any pasted job description
          and compares them against Lalu Kumar&apos;s public work right inside
          your browser (using Needle WebAssembly). Nothing is saved or sent to a
          database.
        </p>
        <ul>
          <li>Zero database, cookies, or localStorage. Data disappears when you leave.</li>
          <li>Clear breakdown of matched skills, partial matches, and gaps.</li>
          <li>Optional AI summary only runs if you click the button.</li>
        </ul>
        <Link href="/projects/fitcheck" className="text-link">
          Read the FitCheck case study ↗
        </Link>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: appJsonLd }}
      />
    </>
  );
}
