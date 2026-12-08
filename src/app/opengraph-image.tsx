import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "J.S. Tours & Travels: Hajj 2027 packages from Bangalore, from ₹10,00,000 per person";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  // A 900px copy of the homepage Kaaba illustration keeps the generated PNG small enough for WhatsApp previews.
  const kaaba = await readFile(join(process.cwd(), "public/images/ai/kaaba-portrait-og.jpg"));
  const src = `data:image/jpeg;base64,${kaaba.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#123d2a", color: "white" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 64px", width: 720 }}>
          <div style={{ fontSize: 24, color: "#d8bb7f", letterSpacing: 4 }}>HAJJ 2027 · BOOKINGS OPEN</div>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, marginTop: 20 }}>Hajj 2027 from Bangalore</div>
          <div style={{ fontSize: 26, marginTop: 24, color: "rgba(255,255,255,0.85)", lineHeight: 1.4 }}>
            13, 20 and 30 days · Fairmont Makkah · Biltmore (Ex-Oberoi) Madinah · VIP &apos;A&apos; tents, Zone 1 · From ₹10,00,000
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 40, color: "#c9a45c" }}>J.S. TOURS &amp; TRAVELS</div>
          <div style={{ fontSize: 20, color: "rgba(255,255,255,0.7)" }}>Govt. approved HGO · Reg. No. KA03760827 · Since 2006</div>
        </div>
        <img src={src} alt="" width={480} height={630} style={{ objectFit: "cover", borderLeft: "8px solid #c9a45c" }} />
      </div>
    ),
    size,
  );
}
