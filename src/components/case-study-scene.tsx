"use client";

import dynamic from "next/dynamic";

const CaseStudyShader = dynamic(
  () => import("./case-study-shader").then((mod) => mod.CaseStudyShader),
  {
    ssr: false,
    loading: () => null,
  }
);

export function CaseStudyScene({ kind }: { kind: string }) {
  return <CaseStudyShader kind={kind} />;
}
