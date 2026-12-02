import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/**
 * The preview image shown when the website is shared (1200 × 630).
 * Generated at build time from the stacked logo in public/brand/.
 */

export const alt = "Vantlix Digital — premium website design and development";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public", "brand", "vantlix-digital-logo-stacked-silver.svg"));
  const source = `data:image/svg+xml;base64,${logo.toString("base64")}`;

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
          backgroundColor: "#050506",
          backgroundImage: "radial-gradient(circle at 50% 28%, #202025 0%, #050506 62%)",
        }}
      >
        <img src={source} width={446} height={330} alt="" />
        <div style={{ marginTop: 48, fontSize: 28, letterSpacing: 2, color: "#9c9ea5" }}>
          Premium website design and development
        </div>
      </div>
    ),
    size,
  );
}
