import { ImageResponse } from "next/og";

export const alt = "Alexandru Roventa — Full-Stack Developer";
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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0d1117",
          backgroundImage:
            "radial-gradient(circle at 25% 20%, #161b22 0%, #0d1117 60%)",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 700,
            color: "#f1f5f9",
            fontFamily: "sans-serif",
          }}
        >
          Alexandru Roventa
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 32,
            color: "#38bdf8",
            fontFamily: "sans-serif",
          }}
        >
          Full-Stack Developer · SaaS Products · AI Integration
        </div>
      </div>
    ),
    { ...size }
  );
}
