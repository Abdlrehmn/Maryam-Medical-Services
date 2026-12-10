import { ImageResponse } from "next/og";
import { siteName } from "@/config/site";

export const alt = `${siteName} | Medical Equipment & Healthcare Supply`;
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
          padding: 80,
          background: "#254A42",
          color: "#F6F8F3",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#A9C5B7" }}>MMS · MEDICAL SERVICES</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 88, lineHeight: 1.05 }}>{siteName}</div>
          <div style={{ display: "flex", fontSize: 34, marginTop: 24, color: "#DCE5DF" }}>Medical equipment, healthcare supplies and procurement support</div>
        </div>
      </div>
    ),
    size,
  );
}
