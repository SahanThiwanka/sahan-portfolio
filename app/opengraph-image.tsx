import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Sahan Thiwanka — Full-Stack Developer & AI Researcher";

export default function OpengraphImage() {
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
          backgroundColor: "#05070d",
          backgroundImage:
            "radial-gradient(circle at 20% 10%, rgba(34,211,238,0.18), transparent 45%), radial-gradient(circle at 85% 85%, rgba(52,211,153,0.15), transparent 45%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "10px 28px",
            borderRadius: 9999,
            border: "1px solid rgba(52,211,153,0.4)",
            backgroundColor: "rgba(52,211,153,0.1)",
            color: "#6ee7b7",
            fontSize: 24,
            marginBottom: 36,
          }}
        >
          Available for new opportunities
        </div>

        <div
          style={{
            fontSize: 92,
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: -2,
          }}
        >
          Sahan Thiwanka
        </div>

        <div
          style={{
            marginTop: 18,
            fontSize: 40,
            fontWeight: 600,
            background: "linear-gradient(100deg, #22d3ee, #34d399)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Full-Stack Developer &amp; AI Researcher
        </div>

        <div
          style={{
            marginTop: 34,
            fontSize: 26,
            color: "#a1a1aa",
            display: "flex",
            gap: 18,
          }}
        >
          React · Next.js · TypeScript · PyTorch · Federated Learning
        </div>
      </div>
    ),
    { ...size }
  );
}
