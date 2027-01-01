import type { Metadata } from "next";
import Link from "next/link";
import { experience, capabilities, profile } from "@/data/portfolio";
import resume from "@/data/resume.json";
import CopyEmailButton from "@/components/portfolio/CopyEmailButton";
export const metadata: Metadata = {
  title: "About",
  description:
    "Experience, certifications, and background of Lalu Kumar — Senior AI & Software Engineer building reliable AI products and full-stack web apps.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | Lalu Kumar",
    description:
      "Experience, certifications, and background of Lalu Kumar — Senior AI & Software Engineer building reliable AI products and full-stack web apps.",
    url: "/about",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Lalu Kumar",
    description:
      "Experience, certifications, and background of Lalu Kumar — Senior AI & Software Engineer building reliable AI products and full-stack web apps.",
    images: ["/opengraph-image"],
  },
};
export default function AboutPage() {
  const profileJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${profile.url}/about`,
    mainEntity: { "@id": `${profile.url}/#person` },
  }).replace(/</g, "\\u003c");
  return (
    <main className="shell page-body" id="main-content" tabIndex={-1}>
      <header className="page-intro">
        <p className="eyebrow">About / {profile.location}</p>
        <h1>
          Curious about the model.
          <br />
          <em>Responsible for the system.</em>
        </h1>
        <p>
          I’m Lalu Kumar, a Senior AI &amp; Software Engineer. I turn complex AI
          models into dependable products—from legal document systems and voice
          workflows to open-source tools and clean, everyday interfaces.
        </p>
        <div className="hero-actions">
          <a href={`mailto:${profile.email}`} className="button-primary">
            Get in touch ↗
          </a>
          <CopyEmailButton email={profile.email} />
          <a
            href="/docs/Lalu_Kumar_FullStack_AI_Engineer.pdf"
            className="text-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read resume ↗
          </a>
        </div>
      </header>
      <section className="experience-section">
        <div>
          <p className="eyebrow">Professional experience</p>
          <h2>
            Building with
            <br />
            <em>real constraints.</em>
          </h2>
          <p className="assistant-description">
            A high-level account of my work. Employer-specific implementation
            details and private material are excluded.
          </p>
        </div>
        <div className="experience-list">
          {experience.map((entry) => (
            <article key={entry.organization}>
              <div className="experience-meta">
                <span>{entry.duration}</span>
                <span>{entry.type}</span>
              </div>
              <h3>{entry.organization}</h3>
              <span className="experience-title">{entry.title}</span>
              <p>{entry.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Engineering capabilities</p>
            <h2>Connecting the pieces.</h2>
          </div>
        </div>
        <div className="capability-grid">
          {capabilities.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <span className="capability-tools">{item.tools}</span>
              <Link className="text-link" href={item.href}>
                Explore the implementation ↗
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Credentials &amp; Education</p>
            <h2>Verified background.</h2>
          </div>
        </div>
        <div className="capability-grid">
          {resume.certifications.map((cert) => (
            <article key={cert.title}>
              <h3>{cert.title}</h3>
              <p>{cert.organization}</p>
              <span className="capability-tools">
                {cert.year ? `Certified · ${cert.year}` : "Certification"}
              </span>
            </article>
          ))}
          {resume.education.map((entry) => (
            <article key={entry.degree}>
              <h3>{entry.degree}</h3>
              <p>{entry.institution}</p>
              <span className="capability-tools">{entry.duration}</span>
            </article>
          ))}
          <article>
            <h3>Beyond the editor</h3>
            <p>
              I enjoy philosophical fiction, anime, and exploring the
              technologies behind everyday tools.
            </p>
          </article>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: profileJsonLd }}
      />
    </main>
  );
}
