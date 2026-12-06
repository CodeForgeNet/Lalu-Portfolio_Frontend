import type { Metadata } from "next";
import Workbench from "@/components/lab/Workbench";
import recordedData from "@/data/lab/recorded-run.json";
import bundledCorpus from "@/data/lab/corpus.json";
import type { Corpus, Run } from "@/lib/lab/types";
export const metadata: Metadata = {
  title: "Document investigation",
  description:
    "Inspect retrieval, follow answer citations to their source, and compare what happens when the evidence changes.",
  alternates: { canonical: "/lab/documents" },
};
export default function DocumentsPage() {
  return (
    <Workbench
      corpus={bundledCorpus as Corpus}
      recorded={recordedData.run as Run | null}
    />
  );
}
