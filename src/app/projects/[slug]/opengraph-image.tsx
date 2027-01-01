import { ImageResponse } from "next/og";
import { profile, studies } from "@/data/portfolio";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return studies.map((study) => ({ slug: study.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = studies.find((item) => item.slug === slug);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#fdfdfd",
        color: "#000000",
        display: "flex",
        flexDirection: "column",
        padding: 72,
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 22,
        }}
      >
        <span>{profile.name}</span>
        <span style={{ color: "#495940" }}>
          {study ? `${study.category} · ${study.year}` : "Case Study"}
        </span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{ fontSize: 64, letterSpacing: -2.5, lineHeight: 1.05 }}>
          {study?.title ?? "Engineering Case Study"}
        </div>
        <div style={{ fontSize: 30, color: "#495940", lineHeight: 1.3 }}>
          {study?.headline ?? profile.role}
        </div>
      </div>
      <div style={{ fontSize: 22, color: "#707070" }}>
        {study ? study.technologies.slice(0, 5).join(" · ") : profile.role}
      </div>
    </div>,
    size,
  );
}
