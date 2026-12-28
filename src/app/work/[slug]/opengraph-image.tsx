import { ImageResponse } from "next/og";
import { PROJECT_THEME_CONFIG, getProject } from "@/lib/projects";
import { SITE_HOSTNAME, SITE_NAME } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  const name = project?.name ?? `${SITE_NAME} Concept Study`;
  const descriptor = project?.descriptor ?? "Digital design & engineering";
  const number = project?.number ?? "00";
  const sector = project?.sector ?? "Digital Studio";
  const palette = project?.palette ?? ["#080A0F", "#2F6BFF", "#7DD3FC"];
  const themeConfig = project
    ? PROJECT_THEME_CONFIG[project.display]
    : { accent: "#2F6BFF", ogSecondary: "#0A2463" };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#080A0F",
          backgroundImage: `radial-gradient(circle at 84% 22%, ${themeConfig.accent}44 0%, transparent 48%), radial-gradient(circle at 15% 88%, ${themeConfig.ogSecondary}55 0%, transparent 44%)`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "#F2F5FA",
          fontFamily: "Helvetica, Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                background: "#131823",
                border: `1px solid ${themeConfig.accent}66`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 18,
                letterSpacing: "0.06em",
              }}
            >
              HK
            </div>
            <span
              style={{
                fontSize: 18,
                letterSpacing: "0.14em",
                opacity: 0.85,
              }}
            >
              {SITE_NAME.toUpperCase()}
            </span>
          </div>
          <span
            style={{
              fontSize: 14,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#A3AEC2",
              border: "1px solid rgba(255,255,255,0.14)",
              borderRadius: 999,
              padding: "8px 18px",
            }}
          >
            {number} / 05 — Concept Study
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span
            style={{
              fontSize: 16,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: themeConfig.accent,
              fontWeight: 600,
            }}
          >
            {sector}
          </span>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.025em",
            }}
          >
            {name}
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#A3AEC2",
              maxWidth: 880,
              lineHeight: 1.35,
            }}
          >
            {descriptor}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 28,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {palette.map((color) => (
              <div
                key={color}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  background: color,
                  border: "1px solid rgba(255,255,255,0.22)",
                }}
              />
            ))}
          </div>
          <span
            style={{
              fontSize: 15,
              color: "#727F96",
              letterSpacing: "0.08em",
            }}
          >
            Fictional concept study · {SITE_HOSTNAME}
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
