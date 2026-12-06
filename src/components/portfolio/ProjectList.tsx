"use client";
import { useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { studies } from "@/data/portfolio";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "professional", label: "Professional" },
  { id: "open source", label: "Open source" },
  { id: "personal", label: "Personal" },
] as const;

export default function ProjectList({
  compact = false,
  limit,
  filterable = false,
}: {
  compact?: boolean;
  limit?: number;
  filterable?: boolean;
}) {
  const [filter, setFilter] = useState<string>("all");
  const filtered =
    filter === "all"
      ? studies
      : studies.filter((p) => p.category.toLowerCase().includes(filter));
  const items = limit ? filtered.slice(0, limit) : filtered;

  function applyFilter(next: string) {
    if (next === filter) return;
    if (typeof document !== "undefined" && "startViewTransition" in document) {
      (document as Document & { startViewTransition: (cb: () => void) => void }).startViewTransition(() => {
        flushSync(() => setFilter(next));
      });
    } else {
      setFilter(next);
    }
  }

  return (
    <>
      {filterable && (
        <div className="project-filters" role="group" aria-label="Filter projects by type">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="filter-pill"
              aria-pressed={filter === item.id}
              onClick={() => applyFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
      <div className="project-list">
        {items.map((project, index) => (
          <article
            key={project.slug}
            className="project-row"
            style={
              {
                "--i": index,
                viewTransitionName: `project-card-${project.slug}`,
              } as CSSProperties
            }
          >
            <div className="project-number">0{index + 1}</div>
            <div className="project-copy">
              <p className="eyebrow">{project.category}</p>
              <h3>
                <Link href={`/projects/${project.slug}`}>
                  <span style={{ viewTransitionName: `project-title-${project.slug}` }}>
                    {project.title}
                  </span>
                  <span aria-hidden="true"> ↗</span>
                </Link>
              </h3>
              <p>{project.summary}</p>
              {!compact && (
                <div className="tags">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              )}
            </div>
            {compact ? (
              <Link
                className="text-link"
                href={`/projects/${project.slug}`}
                style={{ marginTop: "auto", color: "var(--color-accent)" }}
              >
                Read case study <span aria-hidden="true">↗</span>
              </Link>
            ) : (
              <div className="project-evidence">
                <span className="eyebrow">Engineering focus</span>
                <p>{project.outcome}</p>
                <Link className="text-link" href={`/projects/${project.slug}`}>
                  Read case study <span aria-hidden="true">↗</span>
                </Link>
              </div>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
