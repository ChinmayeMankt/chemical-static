// Generates the 1200 by 630 preview image used by WhatsApp, LinkedIn and other Open Graph readers.

import { ImageResponse } from "next/og"; // renders JSX to a PNG at build time

// Alt text for the preview image.
export const alt = "Chemical Static: how to tell the difference between your actual life and a biological bottleneck"; // image description
// Image size recommended for Open Graph previews.
export const size = { width: 1200, height: 630 }; // width and height in pixels
// The image file type.
export const contentType = "image/png"; // PNG output

// The three markers shown as chips, with teal for adequate and amber for grey zone.
const CHIPS = [ // start of chips
  { label: "Ferritin  28 ng/mL", note: "Low stores", color: "#B45309", bg: "#FEF3C7" }, // amber example
  { label: "B12  260 pg/mL", note: "Grey zone", color: "#B45309", bg: "#FFFBEB" }, // amber example
  { label: "Vitamin D  34 ng/mL", note: "Sufficient", color: "#0F766E", bg: "#CCFBF1" }, // teal example
]; // end of chips

// The image itself.
export default function OpengraphImage() { // returns the rendered image
  return new ImageResponse( // build the PNG
    ( // start of the image layout
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#FAFAFA", padding: "64px 72px", fontFamily: "serif" }}> {/* full canvas with the site background */}
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, color: "#0F766E", textTransform: "uppercase", fontFamily: "sans-serif" }}>Biochemistry and lab literacy</div> {/* eyebrow line */}
        <div style={{ display: "flex", flexDirection: "column" }}> {/* title block */}
          <div style={{ display: "flex", fontSize: 104, fontWeight: 700, color: "#111827", letterSpacing: -2 }}>Chemical Static</div> {/* site title, large for small previews */}
          <div style={{ display: "flex", fontSize: 40, color: "#374151", marginTop: 12, lineHeight: 1.25, maxWidth: 1000 }}>How to tell the difference between your actual life and a biological bottleneck.</div> {/* subtitle */}
        </div> {/* end of title block */}
        <div style={{ display: "flex", gap: 16, fontFamily: "sans-serif" }}> {/* chip row */}
          {CHIPS.map((c) => ( /* one chip per marker */
            <div key={c.label} style={{ display: "flex", flexDirection: "column", background: c.bg, borderRadius: 16, padding: "14px 22px" }}> {/* chip box */}
              <div style={{ display: "flex", fontSize: 26, color: "#111827", fontWeight: 600 }}>{c.label}</div> {/* marker and value */}
              <div style={{ display: "flex", fontSize: 22, color: c.color, marginTop: 4 }}>{c.note}</div> {/* band label */}
            </div> /* end of chip box */
          ))} {/* end of chips */}
        </div> {/* end of chip row */}
      </div> /* end of canvas */
    ), // end of the image layout
    { ...size } // use the declared size
  ); // end of ImageResponse
} // end of OpengraphImage
