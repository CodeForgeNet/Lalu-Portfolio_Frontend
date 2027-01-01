import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { profile, studies } from "@/data/portfolio";
import Architecture from "@/components/portfolio/Architecture";
import CaseToc from "@/components/portfolio/CaseToc";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return studies.map((study) => ({ slug: study.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = studies.find((item) => item.slug === slug);
  if (!study)
    return {
      title: "Project not found",
      robots: { index: false },
      alternates: { canonical: null },
    };
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: `${study.title} | ${profile.name}`,
      description: study.summary,
      url: `/projects/${slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} | ${profile.name}`,
      description: study.summary,
    },
  };
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = studies.findIndex((item) => item.slug === slug);
  const study = studies[index];
  if (!study) notFound();
  const nextStudy = studies[(index + 1) % studies.length];
  const studyUrl = `${profile.url}/projects/${study.slug}`;
  const repoLink = study.links.find((l) => l.href.includes("github.com"))?.href;
  const studyJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: study.title,
        description: study.summary,
        url: studyUrl,
        mainEntityOfPage: studyUrl,
        keywords: study.technologies.join(", "),
        author: {
          "@type": "Person",
          "@id": `${profile.url}/#person`,
          name: profile.name,
          url: profile.url,
        },
      },
      ...(repoLink
        ? [
            {
              "@type": "SoftwareSourceCode",
              name: study.title,
              description: study.summary,
              codeRepository: repoLink,
              url: studyUrl,
              programmingLanguage: study.technologies.slice(0, 3),
              author: { "@id": `${profile.url}/#person` },
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: profile.url },
          { "@type": "ListItem", position: 2, name: "Work", item: `${profile.url}/projects` },
          { "@type": "ListItem", position: 3, name: study.title, item: studyUrl },
        ],
      },
    ],
  }).replace(/</g, "\\u003c");
  return (
    <main className="shell page-body" id="main-content" tabIndex={-1}>
      <header className="page-intro">
        <Link href="/projects" className="text-link">
          ← All work
        </Link>
        <p className="eyebrow">
          {study.category} / {study.year}
        </p>
        <h1>
          <span style={{ viewTransitionName: `project-title-${study.slug}` }}>
            {study.title}
          </span>
          <br />
          <em>{study.headline}</em>
        </h1>
        <p>{study.summary}</p>
        <div className="hero-actions">
          {study.links.map((link) => {
            const isExternal = link.href.startsWith("http");
            return (
              <Link
                className="button-primary"
                key={link.href}
                href={link.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
              >
                {link.label} ↗
              </Link>
            );
          })}
        </div>
      </header>
      <div className="case-meta">
        <div>
          <span className="eyebrow">My contribution</span>
          <p>{study.contribution}</p>
        </div>
        <div>
          <span className="eyebrow">Built with</span>
          <p>{study.technologies.join(" · ")}</p>
        </div>
        <div>
          <span className="eyebrow">Engineering outcome</span>
          <p>{study.outcome}</p>
        </div>
      </div>
      {study.architecture && <Architecture architecture={study.architecture} />}
      <div className="case-body">
        <CaseToc
          items={[
            ...study.sections.map((section, index) => ({
              id: `section-${index}`,
              label: section.title,
            })),
            ...(study.decisions
              ? [{ id: "decisions", label: "Decision records" }]
              : []),
          ]}
        />
        <div>
          {study.sections.map((section, index) => (
            <section
              className="case-section"
              id={`section-${index}`}
              key={section.title}
            >
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
          {study.decisions && (
            <section className="case-section" id="decisions">
              <h2>Engineering decision records</h2>
              {study.decisions.map((decision, index) => (
                <details className="decision" key={decision.title}>
                  <summary>
                    0{index + 1} / {decision.title}
                  </summary>
                  <p>
                    <strong>Context.</strong> {decision.context}
                  </p>
                  <p>
                    <strong>Decision.</strong> {decision.decision}
                  </p>
                  <p>
                    <strong>Trade-off.</strong> {decision.consequence}
                  </p>
                </details>
              ))}
            </section>
          )}
          <aside className="evidence-note">
            <span className="eyebrow">Evidence & scope</span>
            <p>{study.evidence}</p>
          </aside>
          <div className="case-next">
            <Link href="/projects" className="text-link">
              ← All projects
            </Link>
            <Link href={`/projects/${nextStudy.slug}`} className="case-next-card">
              <span className="eyebrow">Next case study</span>
              <strong>
                {nextStudy.title} <span aria-hidden="true">↗</span>
              </strong>
            </Link>
          </div>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: studyJsonLd }}
      />
    </main>
  );
}
