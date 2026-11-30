import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "J.S. Tours & Travels: Premium Hajj 2027 Packages from Bangalore";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const kaaba = await readFile(join(process.cwd(), "public/images/kaaba.jpg"));
  const src = `data:image/jpeg;base64,${kaaba.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#1e5b3f", color: "white" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 64px", width: 720 }}>
          <div style={{ fontSize: 24, color: "#d8bb7f", letterSpacing: 4 }}>HAJJ 2027 · BOOKINGS OPEN</div>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, marginTop: 20 }}>Premium Hajj from Bangalore</div>
          <div style={{ fontSize: 26, marginTop: 24, color: "rgba(255,255,255,0.85)", lineHeight: 1.4 }}>
            Fairmont Makkah · Biltmore (Ex. Oberoi) Madinah · VIP Tents &apos;A&apos; Category Zone 1
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 40, color: "#c9a45c" }}>J.S. TOURS &amp; TRAVELS</div>
          <div style={{ fontSize: 20, color: "rgba(255,255,255,0.7)" }}>Govt. of India approved Hajj Group Organiser</div>
        </div>
        <img src={src} alt="" width={480} height={630} style={{ objectFit: "cover", borderLeft: "8px solid #c9a45c" }} />
      </div>
    ),
    size,
  );
}
