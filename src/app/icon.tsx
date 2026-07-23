import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = {
  width: 64,
  height: 64,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#020617",
          color: "#34d399",
          border: "4px solid #10b981",
          borderRadius: "14px",
          fontSize: "28px",
          fontWeight: 900,
          fontFamily: "Arial, sans-serif",
        }}
      >
        AH
      </div>
    ),
    size
  );
}
