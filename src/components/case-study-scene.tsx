"use client";

import dynamic from "next/dynamic";
import type { ProjectTheme } from "@/lib/projects";

const CaseStudyShader = dynamic(
  () => import("./case-study-shader").then((mod) => mod.CaseStudyShader),
  {
    ssr: false,
    loading: () => null,
  }
);

export function CaseStudyScene({ kind }: { kind: ProjectTheme }) {
  return <CaseStudyShader kind={kind} />;
}
