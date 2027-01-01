import "./globals.css";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/portfolio/Footer";
import { ShaderArt } from "@/components/ui/shader-art";
import { profile } from "@/data/portfolio";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: {
    default: `${profile.name} — AI Systems, RAG & Full Stack Engineer`,
    template: `%s | ${profile.name}`,
  },
  description: profile.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Lalu Kumar — Applied AI Systems Lab",
    title: `${profile.name} — AI Systems, RAG & Full Stack Engineer`,
    description: profile.description,
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — AI Systems, RAG & Full Stack Engineer`,
    description: profile.description,
    images: ["/opengraph-image"],
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${profile.url}/#person`,
        name: profile.name,
        jobTitle: profile.role,
        description: profile.description,
        url: profile.url,
        image: `${profile.url}/img/lalu-kumar-portrait.webp`,
        homeLocation: {
          "@type": "Place",
          name: profile.location,
        },
        knowsAbout: [
          "AI Systems",
          "Retrieval-Augmented Generation",
          "Multi-Agent Systems",
          "TypeScript",
          "Python",
          "Next.js",
          "FastAPI",
          "Model Context Protocol",
          "Full Stack Engineering",
        ],
        sameAs: [
          profile.github,
          profile.linkedin,
          "https://pypi.org/project/neurosight/",
          "https://www.npmjs.com/package/genesis-forge",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${profile.url}/#website`,
        name: profile.name,
        url: profile.url,
        publisher: { "@id": `${profile.url}/#person` },
      },
    ],
  };
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("color-scheme");if(t==="light"||t==="dark"){document.querySelector('meta[name="color-scheme"]').content=t;document.documentElement.dataset.theme=t;}}catch{}`,
          }}
        />
      </head>
      <body className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
        <ShaderArt
          className="pointer-events-none fixed inset-0 -z-10"
          colors={{
            base: "var(--color-bg)",
            accent: "var(--color-accent)",
            ink: "var(--color-text)",
          }}
          intensity={0.45}
          interactive={false}
          speed={0.8}
        />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
