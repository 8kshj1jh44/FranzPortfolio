import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 } as const;

const SITE_HOST = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://franz-portfolio-psi.vercel.app"
)
  .replace(/^https?:\/\//, "")
  .replace(/\/+$/, "");

export function buildSocialImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          padding: "64px 72px",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(79, 142, 247, 0.18), transparent 45%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 56,
                height: 56,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 16,
                backgroundColor: "#f5f5f7",
                fontSize: 24,
                fontWeight: 700,
                color: "#09090b",
              }}
            >
              FL
            </div>
            <div style={{ fontSize: 26, fontWeight: 600, color: "#f5f5f7" }}>
              Franz Lyster
            </div>
          </div>
          <div style={{ fontSize: 20, color: "#a1a1aa" }}>{SITE_HOST}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 62,
              fontWeight: 700,
              color: "#f5f5f7",
              lineHeight: 1.06,
              letterSpacing: -2,
            }}
          >
            GHL Automations &amp; Full-Stack
            <br />
            Web Builds That Convert
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#a1a1aa",
              maxWidth: 920,
              lineHeight: 1.4,
            }}
          >
            GoHighLevel speed-to-lead workflows, n8n AI agents, and fast
            Next.js and WordPress sites for agencies and service businesses.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            fontSize: 20,
            color: "#4f8ef7",
            fontWeight: 500,
          }}
        >
          <span>GoHighLevel</span>
          <span style={{ color: "#3f3f46" }}>|</span>
          <span>n8n AI Agents</span>
          <span style={{ color: "#3f3f46" }}>|</span>
          <span>Next.js &amp; WordPress</span>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
