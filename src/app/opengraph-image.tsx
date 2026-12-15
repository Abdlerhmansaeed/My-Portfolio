import { ImageResponse } from "next/og";

export const alt =
  "Abdelrhman Saeed Ali — Flutter engineer. Production mobile software.";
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
          background: "#fbf9f5",
          color: "#16161a",
          padding: "52px 62px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #e4dfd5",
            paddingBottom: "20px",
            fontSize: "18px",
            letterSpacing: "2px",
            color: "#1d4ed8",
          }}
        >
          <span>ABDELRHMAN SAEED ALI</span>
          <span>CAIRO · OPEN TO WORK</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: "90px",
              fontWeight: 700,
              letterSpacing: "-4px",
              lineHeight: 1.02,
            }}
          >
            Production
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "90px",
              fontWeight: 700,
              letterSpacing: "-4px",
              lineHeight: 1.02,
              color: "#1d4ed8",
            }}
          >
            mobile software.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: "26px",
              fontSize: "26px",
              color: "#5d5c66",
            }}
          >
            Flutter engineer · Clean architecture · 60 fps
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #e4dfd5",
            paddingTop: "20px",
            fontSize: "18px",
            letterSpacing: "2px",
            color: "#5d5c66",
          }}
        >
          <span>03 APPS LIVE ON GOOGLE PLAY</span>
          <span>09 PROJECTS</span>
        </div>
      </div>
    ),
    size,
  );
}
