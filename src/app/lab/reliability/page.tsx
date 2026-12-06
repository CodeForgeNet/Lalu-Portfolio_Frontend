import type { Metadata } from "next";
import ReliabilityLab from "@/components/lab/ReliabilityLab";
import { fallbackScenarios } from "@/lib/reliability";

export const metadata: Metadata = {
  title: "AI reliability lab",
  description: "Break curated RAG failure cases and inspect transparent guardrail checks.",
  alternates: { canonical: "/lab/reliability" },
};

export default function ReliabilityPage() {
  return <ReliabilityLab scenarios={fallbackScenarios} />;
}
