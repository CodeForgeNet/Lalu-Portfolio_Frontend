"use client";

import { Check, Link2, Share2 } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

type Props = {
  url: string;
  title: string;
};

const emptySubscribe = () => () => {};
const getCanShare = () => typeof navigator !== "undefined" && typeof navigator.share === "function";

export function ShareBar({ url, title }: Props) {
  const [copied, setCopied] = useState(false);
  const canShare = useSyncExternalStore(emptySubscribe, getCanShare, () => false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function handleShare() {
    try {
      await navigator.share({ title, url });
    } catch {
      // User dismissed share sheet or browser denied; no-op.
    }
  }

  return (
    <nav
      aria-label="Share article"
      className="mt-10 pt-6 border-t border-[var(--color-border)] flex flex-wrap items-center gap-2"
    >
      <span className="eyebrow mr-1">Share</span>
      {canShare && (
        <button
          type="button"
          onClick={handleShare}
          className="filter-pill inline-flex items-center gap-1.5"
        >
          <Share2 size={14} aria-hidden="true" />
          Share
        </button>
      )}
      <button
        type="button"
        onClick={handleCopy}
        className="filter-pill inline-flex items-center gap-1.5"
        aria-live="polite"
      >
        {copied ? <Check size={14} aria-hidden="true" /> : <Link2 size={14} aria-hidden="true" />}
        {copied ? "Copied" : "Copy link"}
      </button>
      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        className="filter-pill inline-flex items-center gap-1.5"
      >
        X <span aria-hidden="true">↗</span>
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="filter-pill inline-flex items-center gap-1.5"
      >
        LinkedIn <span aria-hidden="true">↗</span>
      </a>
    </nav>
  );
}
