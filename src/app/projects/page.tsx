import type { Metadata } from "next";
import ProjectList from "@/components/portfolio/ProjectList";
import { profile, studies } from "@/data/portfolio";
export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Case studies in practical AI, legal drafting safety, computer vision, developer tools, and full-stack software, explained in plain language with technical depth.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Work & Case Studies | Lalu Kumar",
    description:
      "Case studies in practical AI, legal drafting safety, computer vision, developer tools, and full-stack software.",
    url: "/projects",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Work & Case Studies | Lalu Kumar",
    description:
      "Case studies in practical AI, legal drafting safety, computer vision, developer tools, and full-stack software.",
    images: ["/opengraph-image"],
  },
};
export default function ProjectsPage() {
  const collectionJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Work & Case Studies",
    url: `${profile.url}/projects`,
    isPartOf: { "@id": `${profile.url}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: studies.map((study, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: study.title,
        url: `${profile.url}/projects/${study.slug}`,
      })),
    },
  }).replace(/</g, "\\u003c");
  return (
    <main className="shell page-body" id="main-content" tabIndex={-1}>
      <header className="page-intro">
        <p className="eyebrow">Selected work / Case studies</p>
        <h1>
          The systems.
          <br />
          <em>The decisions behind them.</em>
        </h1>
        <p>
          Real products, open-source libraries, and experiments, each starting
          with the plain-English problem before diving into architecture and
          trade-offs.
        </p>
      </header>
      <ProjectList filterable />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: collectionJsonLd }}
      />
    </main>
  );
}
