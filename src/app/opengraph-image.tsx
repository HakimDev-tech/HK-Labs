import { ImageResponse } from "next/og";

export const alt =
  "HK Labs — Independent digital studio designing and engineering websites for service businesses";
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
          background: "#F4F1EA",
          color: "#181A17",
          fontFamily: "Helvetica, Arial, sans-serif",
          borderTop: "8px solid #B84426",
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
              gap: 16,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: -0.5,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                background: "#181A17",
                color: "#F4F1EA",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: -0.5,
              }}
            >
              HK
            </div>
            <span>HK LABS</span>
          </div>
          <div
            style={{
              fontSize: 14,
              letterSpacing: 3,
              color: "#595D54",
            }}
          >
            DIGITAL CRAFT / US &amp; UK
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            maxWidth: 960,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 16,
              letterSpacing: 3,
              color: "#B84426",
              fontWeight: 600,
            }}
          >
            <div style={{ width: 32, height: 2, background: "#B84426" }} />
            INDEPENDENT DIGITAL STUDIO
          </div>
          <div
            style={{
              fontSize: 72,
              fontWeight: 600,
              lineHeight: 1.02,
              letterSpacing: -2.8,
            }}
          >
            Clear, engineered websites for businesses built to last.
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#3D403A",
              lineHeight: 1.4,
            }}
          >
            Strategy, interface design, and frontend engineering — handled directly.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #CFCBC0",
            paddingTop: 24,
            fontSize: 14,
            letterSpacing: 2,
            color: "#595D54",
          }}
        >
          <span>HK-LABS.VERCEL.APP</span>
          <span>01 — 05 / CONCEPT STUDIES</span>
        </div>
      </div>
    ),
    size
  );
}
