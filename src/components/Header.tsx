"use client";
import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/projects", label: "Work" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/lab", label: "Lab" },
  { href: "/lab/resume-match", label: "FitCheck" },
  { href: "/lab/reliability", label: "Reliability" },
];
const STORAGE_KEY = "color-scheme";

function applyScheme(value: string | null) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (value === "light" || value === "dark") {
    if (meta) meta.content = value;
    document.documentElement.dataset.theme = value;
  } else {
    if (meta) meta.content = "light dark";
    delete document.documentElement.dataset.theme;
  }
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) applyScheme(event.newValue);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function toggleTheme() {
    const system = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {}
    const current = stored === "light" || stored === "dark" ? stored : system;
    const target = current === "dark" ? "light" : "dark";
    const next = target === system ? null : target;
    try {
      if (next) localStorage.setItem(STORAGE_KEY, next);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {}
    applyScheme(next);
  }
  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <nav className="shell header-inner" aria-label="Main navigation">
        <Link
          href="/"
          className="wordmark"
          onClick={() => setOpen(false)}
          aria-label="Lalu Kumar — home"
        >
          <span className="monogram">
            lk<span>.</span>
          </span>
          <span>Lalu Kumar</span>
        </Link>
        <button
          ref={toggle}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-links"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close −" : "Menu +"}
        </button>
        <div
          id="main-links"
          className={`header-links ${open ? "is-open" : ""}`}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href || (link.href !== "/lab" && pathname.startsWith(`${link.href}/`)) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="header-contact"
            onClick={() => setOpen(false)}
          >
            Let’s talk <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
        >
          <span className="theme-icon-dark">
            <Moon size={15} aria-hidden="true" />
            <span className="sr-only">Switch to dark theme</span>
          </span>
          <span className="theme-icon-light">
            <Sun size={15} aria-hidden="true" />
            <span className="sr-only">Switch to light theme</span>
          </span>
        </button>
      </nav>
      <span className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
