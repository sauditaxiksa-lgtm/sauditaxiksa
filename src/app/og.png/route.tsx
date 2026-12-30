import { ImageResponse } from "next/og";
import { bends, landSaudi, landServed, nodes } from "@/content/map-data";
export const dynamic = "force-static";
/** Preview picture for WhatsApp and social links. */
export function GET() {
  const pt = (p: [number, number]) => p.join(" ");
  const line = "M" + [nodes.riyadh, ...bends["riyadh-abudhabi"], nodes.abudhabi, nodes.dubai].map(pt).join("L");
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#00008b", color: "#fff", alignItems: "center", padding: 60 }}>
      <div style={{ display: "flex", flexDirection: "column", width: 540 }}>
        <div style={{ fontSize: 66, lineHeight: 1.1 }}>SaudiTaxiKSA</div>
        <div style={{ fontSize: 33, marginTop: 26, lineHeight: 1.4 }}>Private transfers in Saudi Arabia, the Gulf and Jordan</div>
      </div>
      <svg width="600" height="442" viewBox="0 0 760 560">
        <path d={landServed} fill="#4040a8" /><path d={landSaudi} fill="#2b2b9d" stroke="#7f7fc5" />
        <path d={line} fill="none" stroke="#fff" strokeWidth="5" />
        <circle cx={nodes.riyadh[0]} cy={nodes.riyadh[1]} r="9" fill="#fff" /><circle cx={nodes.dubai[0]} cy={nodes.dubai[1]} r="9" fill="#fff" />
      </svg>
    </div>,
    { width: 1200, height: 630 },
  );
}
