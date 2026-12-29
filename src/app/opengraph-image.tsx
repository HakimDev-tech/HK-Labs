import { ImageResponse } from "next/og";
import { SITE_HOSTNAME, SITE_NAME } from "@/lib/site";

export const alt =
  "HK Labs — Digital Studio | Design, WebGL & Engineering";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #080A0F 0%, #0E1525 58%, #0A1D4D 100%)",
          color: "#F2F5FA",
          fontFamily: "Helvetica, Arial, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 1.5,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: "#131823",
                border: "1px solid rgba(47,107,255,0.65)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                color: "#F2F5FA",
              }}
            >
              HK
            </div>
            <span>{SITE_NAME.toUpperCase()}</span>
          </div>
          <div
            style={{
              fontSize: 13,
              letterSpacing: 3,
              color: "#7DD3FC",
            }}
          >
            DIGITAL STUDIO / US &amp; UK
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            maxWidth: 940,
          }}
        >
          <div
            style={{
              fontSize: 15,
              letterSpacing: 3.5,
              color: "#5E92FF",
              fontWeight: 600,
            }}
          >
            DESIGN · INTERACTION · ENGINEERING
          </div>
          <div
            style={{
              fontSize: 70,
              fontWeight: 700,
              lineHeight: 1.03,
              letterSpacing: -2.2,
            }}
          >
            Digital products engineered with tactile precision.
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#A3AEC2",
              lineHeight: 1.4,
            }}
          >
            Bespoke websites, interactive WebGL experiences, and modern web
            applications crafted for ambitious businesses.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 24,
            fontSize: 14,
            letterSpacing: 2,
            color: "#727F96",
          }}
        >
          <span>{SITE_HOSTNAME.toUpperCase()}</span>
          <span>CONCEPT STUDIES / 01 — 05</span>
        </div>
      </div>
    ),
    size
  );
}
