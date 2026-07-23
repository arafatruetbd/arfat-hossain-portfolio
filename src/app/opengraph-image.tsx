import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Arfat Hossain portfolio social preview";
export const size = {
  width: 1200,
  height: 630,
};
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
          background: "#020617",
          color: "#f8fafc",
          padding: "72px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <div
            style={{
              width: "88px",
              height: "88px",
              borderRadius: "18px",
              border: "2px solid #10b981",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#34d399",
              fontSize: "34px",
              fontWeight: 800,
            }}
          >
            AH
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ color: "#34d399", fontSize: "28px", fontWeight: 700 }}>
              Arfat Hossain
            </div>
            <div style={{ color: "#cbd5e1", fontSize: "24px" }}>
              Senior Software Engineer
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ fontSize: "72px", lineHeight: 1.05, fontWeight: 900 }}>
            Secure, scalable digital products.
          </div>
          <div style={{ color: "#cbd5e1", fontSize: "30px", lineHeight: 1.35 }}>
            Full Stack Software Engineer building enterprise systems, cloud applications, and AI-powered products.
          </div>
        </div>
      </div>
    ),
    size
  );
}
