import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/** Shared Open Graph card: dark editorial panel with the monogram, a mono label and a large title. */
export function renderOgImage({ label, title, subtitle }: { label: string; title: string; subtitle?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0e1116",
          backgroundImage: "radial-gradient(rgba(233,236,241,0.09) 1.5px, transparent 1.5px)",
          backgroundSize: "30px 30px",
          color: "#e9ecf1",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <svg width="128" height="64" viewBox="0 0 64 32" fill="none">
            <g stroke="#e9ecf1" strokeWidth="3.2" strokeLinecap="square">
              <path d="M4 6 L12 16 L20 6 M12 16 V26" />
              <path d="M38.5 9.5 C37 7 34.6 6 32 6 C27.8 6 25.4 8.2 25.4 11 C25.4 17.6 39 14.6 39 20.8 C39 24 36 26 32 26 C28.9 26 26.4 24.8 24.8 22.6" />
              <path d="M45 26 V6 H52.5 C56.7 6 58.8 8.4 58.8 11.5 C58.8 14.6 56.7 17 52.5 17 H45 M52 17 L59.5 26" />
            </g>
            <rect x="4" y="29" width="10" height="2.4" fill="#ff6b7f" />
          </svg>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, color: "#ff6b7f", textTransform: "uppercase" }}>{label}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 800, letterSpacing: -3, lineHeight: 1.05 }}>{title}</div>
          {subtitle && (
            <div style={{ display: "flex", marginTop: 24, fontSize: 34, color: "#9aa3b2", lineHeight: 1.3, maxWidth: 980 }}>{subtitle}</div>
          )}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
