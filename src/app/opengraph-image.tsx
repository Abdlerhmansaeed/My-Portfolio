import { ImageResponse } from "next/og";

export const alt =
  "Abdelrhman Saeed Ali — Mobile software engineer. Building mobile experiences that matter.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #151827 58%, #1c2a55 100%)",
          color: "#f7f8fc",
          padding: "52px 62px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(255,255,255,0.12)",
            paddingBottom: "20px",
            fontSize: "18px",
            letterSpacing: "2px",
            color: "#9db8ff",
          }}
        >
          <span>ABDELRHMAN SAEED ALI</span>
          <span>MOBILE SOFTWARE ENGINEER · CAIRO</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: "84px",
              fontWeight: 800,
              letterSpacing: "-4px",
              lineHeight: 1.04,
            }}
          >
            Building Mobile
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "84px",
              fontWeight: 800,
              letterSpacing: "-4px",
              lineHeight: 1.04,
              color: "#7fa2ff",
            }}
          >
            Experiences That Matter.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: "26px",
              fontSize: "26px",
              color: "#b6bfd6",
            }}
          >
            Clean Architecture · Real-time tracking · Store delivery
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "20px",
            fontSize: "18px",
            letterSpacing: "2px",
            color: "#9aa3bd",
          }}
        >
          <span>03 STORE RELEASES</span>
          <span>09 PROJECTS</span>
        </div>
      </div>
    ),
    size,
  );
}
