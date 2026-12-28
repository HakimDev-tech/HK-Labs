"use client";

import dynamic from "next/dynamic";

const FluidHeroCanvas = dynamic(
  () => import("./fluid-hero-canvas").then((mod) => mod.FluidHeroCanvas),
  {
    ssr: false,
    loading: () => <div className="hero-canvas-layer" aria-hidden="true" />,
  }
);

export function HeroScene() {
  return <FluidHeroCanvas />;
}
