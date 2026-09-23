import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000000",
          display: "flex",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: 5, left: 15, width: 4, height: 4, borderRadius: 999, background: "#fff" }} />
        <div style={{ position: "absolute", top: 23, left: 4, width: 4, height: 4, borderRadius: 999, background: "#fff" }} />
        <div style={{ position: "absolute", top: 23, left: 24, width: 4, height: 4, borderRadius: 999, background: "#fff" }} />
      </div>
    ),
    { ...size },
  );
}
