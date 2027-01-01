import type { Metadata } from "next";
import Link from "next/link";
import Assistant from "@/components/portfolio/Assistant";
export const metadata: Metadata = {
  title: "Interactive AI Lab",
  description:
    "Try live AI demos: inspect how answers cite documents, test failure guardrails, match a job description privately in your browser, or ask the portfolio assistant.",
  alternates: { canonical: "/lab" },
  openGraph: {
    title: "Interactive AI Lab | Lalu Kumar",
    description:
      "Try live AI demos: inspect how answers cite documents, test failure guardrails, match a job description privately in your browser, or ask the portfolio assistant.",
    url: "/lab",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Interactive AI Lab | Lalu Kumar",
    description:
      "Try live AI demos: inspect how answers cite documents, test failure guardrails, match a job description privately in your browser, or ask the portfolio assistant.",
    images: ["/opengraph-image"],
  },
};
export default function LabPage() {
  return (
    <main className="shell page-body" id="main-content" tabIndex={-1}>
      <header className="page-intro">
        <p className="eyebrow">Applied AI Systems Lab / Interactive work</p>
        <h1>
          Open the box.
          <br />
          <em>Inspect what happens.</em>
        </h1>
        <p>
          Don’t just read about AI. Test it. Ask questions about my work, watch
          how answers pull facts from documents, or check job fit privately in
          your browser.
        </p>
      </header>
      <section className="lab-feature lab-page-feature" aria-labelledby="evidence-feature-title">
        <div>
          <p className="eyebrow">01 / Document ingestion + evidence</p>
          <h2 id="evidence-feature-title">
            Change the evidence.
            <br />
            <em>See what survives.</em>
          </h2>
          <p>
            Start with a sample set of documents, see which paragraphs the AI
            picked for a question, then hide a source and watch the answer update.
          </p>
          <div className="hero-actions">
            <Link className="button-primary" href="/lab/documents">
              Open the evidence workbench <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="/lab/reliability">
              Break an AI answer ↗
            </Link>
          </div>
        </div>
        <div className="evidence-graphic" aria-label="Evidence workbench flow">
          <div className="evidence-line">
            <span>01</span> SELECT SOURCE DOCUMENTS <b>↘</b>
          </div>
          <div className="evidence-line">
            <span>02</span> RETRIEVE TRACEABLE PASSAGES <b>↘</b>
          </div>
          <div className="evidence-line">
            <span>03</span> COMPARE, REPLAY, EXPORT <b>↗</b>
          </div>
          <p>Prepared corpus · source offsets · recorded run</p>
        </div>
      </section>
      <section className="lab-feature lab-page-feature" aria-labelledby="resume-match-title">
        <div>
          <p className="eyebrow">02 / Browser-local recruiter utility</p>
          <h2 id="resume-match-title">Paste a role.<br /><em>See the evidence.</em></h2>
          <p>Paste any job description to compare it against my public experience. Your text stays in your browser and is cleared when you leave.</p>
          <Link className="button-primary" href="/lab/resume-match">Open the resume match analyzer <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="evidence-graphic" aria-label="Resume match flow">
          <div className="evidence-line"><span>01</span> EXTRACT ROLE REQUIREMENTS <b>↘</b></div>
          <div className="evidence-line"><span>02</span> COMPARE LOCAL EVIDENCE <b>↘</b></div>
          <div className="evidence-line"><span>03</span> SHOW MATCHES, GAPS, QUESTIONS <b>↗</b></div>
          <p>Needle WASM · no Pinecone · memory only</p>
        </div>
      </section>
      <div className="lab-layout">
        <section id="assistant" aria-label="Portfolio assistant">
          <Assistant />
        </section>
        <aside className="lab-aside">
          <div>
            <p className="eyebrow">03 / Portfolio assistant</p>
            <h2>Ask about the work</h2>
            <p>
              Ask a plain question about my projects or experience and watch the
              steps it takes to answer.
            </p>
            <Link className="text-link" href="#assistant">
              Try the assistant ↓
            </Link>
          </div>
          <div>
            <p className="eyebrow">04 / Read the implementation</p>
            <h2>Behind the assistant</h2>
            <p>
              Explore the request path, semantic cache trade-offs, and the
              boundary between retrieved context and a grounded claim.
            </p>
            <Link className="text-link" href="/projects/ai-portfolio">
              Read the case study ↗
            </Link>
          </div>
          <div>
            <p className="eyebrow">A note on AI output</p>
            <p>
              Responses are generated and may be mistaken. The written project
              notes remain available when an AI provider is unavailable.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
