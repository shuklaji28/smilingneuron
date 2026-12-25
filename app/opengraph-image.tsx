import { ImageResponse } from "next/og"
import { Smile } from "@/components/smile"
import { site } from "@/lib/site"

export const dynamic = "force-static"

export const alt = `${site.name}: ${site.tagline}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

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
          background: "#000",
          color: "#f2f2f2",
        }}
      >
        <Smile size={120} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, letterSpacing: "-0.05em" }}>{site.name}</div>
          <div style={{ fontSize: 40, color: "#9a9a9a" }}>{site.tagline}</div>
        </div>
      </div>
    ),
    size,
  )
}
