import { ImageResponse } from "next/og";
export const alt = "Raj Puthawala — Freelance full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#f7f6f2",
        color: "#242820",
        padding: "72px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", fontSize: 30 }}>
        raj<span style={{ color: "#b94627" }}>.</span>puthawala
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 76,
          letterSpacing: "-3px",
          lineHeight: 1.12,
        }}
      >
        <span>Your next big idea.</span>
        <span style={{ color: "#b94627" }}>Let’s build it.</span>
      </div>
      <div
        style={{
          display: "flex",
          borderTop: "1px solid #d9dbd1",
          paddingTop: 25,
          justifyContent: "space-between",
          fontSize: 22,
        }}
      >
        <span>Freelance full-stack developer</span>
        <span>Websites · Web apps · E-commerce</span>
      </div>
    </div>,
    size,
  );
}
