import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Arun Kumar S | Software Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "src/assets/profile.png"));
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 96px",
          background: "linear-gradient(135deg, #0a0a0a 0%, #111827 60%, #1e1b4b 100%)",
          color: "#ffffff",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc}
          alt=""
          width={320}
          height={320}
          style={{ borderRadius: 9999, objectFit: "cover", border: "6px solid #6366f1" }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 72, fontWeight: 700 }}>Arun Kumar S</div>
          <div style={{ fontSize: 40, color: "#a5b4fc" }}>Software Developer</div>
          <div style={{ fontSize: 28, color: "#9ca3af", marginTop: 16 }}>
            React.js · Next.js · TypeScript · Redux
          </div>
        </div>
      </div>
    ),
    size,
  );
}
