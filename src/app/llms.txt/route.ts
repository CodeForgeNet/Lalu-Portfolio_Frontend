import { profile, studies } from "@/data/portfolio";
import resume from "@/data/resume.json";
import { getPublishedBlogPosts } from "@/lib/backendProxy";

export const dynamic = "force-dynamic";

// Dynamic so auto-published blog posts are immediately visible to AI agents and search crawlers.
export async function GET() {
  const posts = await getPublishedBlogPosts().catch(() => []);

  const lines = [
    `# ${profile.name} — ${profile.role}`,
    "",
    `> ${profile.description}`,
    "",
    `Canonical URL: ${profile.url}`,
    `Location: ${profile.location}`,
    `Email: ${profile.email}`,
    "",
    "## Key Results",
    "- 98.5% retrieval precision on production legal RAG pipelines (HyDE, BM25, RRF, Cohere reranking).",
    "- 125x lower per-case LLM cost ($2.00 to $0.016) with async queuing and SHA-256 deduplication.",
    "- Open-source PRs merged in OpenClaw (1M+ WAU fix) and Hermes Agent (40% token reduction).",
    "- Self-hosted Kokoro TTS on Google Cloud Run (replaced $50/mo SaaS).",
    "",
    "## Certifications",
    ...resume.certifications.map((c) => `- ${c.title} — ${c.organization}${c.year ? ` (${c.year})` : ""}`),
    "",
    "## Key Pages",
    `- [Home](${profile.url}/): Overview, proof metrics, selected work, open source, and capabilities.`,
    `- [Work](${profile.url}/projects): Plain-English and technical case studies.`,
    `- [Blog](${profile.url}/blog): Articles on applied AI, RAG, LLM reliability, and software engineering.`,
    `- [About](${profile.url}/about): Experience, certifications, education, and resume.`,
    `- [Lab](${profile.url}/lab): Interactive AI tools and portfolio assistant.`,
    `- [Document Investigation](${profile.url}/lab/documents): Inspect which passages an AI read and compare answers when sources change.`,
    `- [AI Reliability Lab](${profile.url}/lab/reliability): Test real AI failure cases and rule-based safety checks.`,
    `- [FitCheck](${profile.url}/lab/resume-match): Private, browser-local job description matcher.`,
    "",
    "## Case Studies",
    ...studies.map((s) => `- [${s.title}](${profile.url}/projects/${s.slug}): ${s.summary}`),
    ...(posts.length > 0
      ? [
          "",
          "## Published Blog Posts",
          ...posts.map(
            (p) =>
              `- [${p.title}](${profile.url}/blog/${p.slug}): ${
                p.seoMeta?.metaDescription ||
                p.bodyMarkdown.replace(/[#*_`>\[\]()]/g, "").replace(/\s+/g, " ").trim().slice(0, 140)
              }`
          ),
        ]
      : []),
    "",
    "## Profiles & Packages",
    `- GitHub: ${profile.github}`,
    `- LinkedIn: ${profile.linkedin}`,
    "- PyPI: https://pypi.org/project/neurosight/",
    "- npm (genesis-forge): https://www.npmjs.com/package/genesis-forge",
    "- npm (tuneprompt): https://www.npmjs.com/package/tuneprompt",
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=3600",
    },
  });
}
