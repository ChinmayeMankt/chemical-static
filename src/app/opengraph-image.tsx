// Generates the 1200 by 630 preview image used by WhatsApp, LinkedIn and other Open Graph readers.

import { ImageResponse } from "next/og"; // renders JSX to a PNG at build time

// Alt text for the preview image.
export const alt = "Chemical Static: why constructive criticism can feel like a personal attack when your biological baseline is depleted, and how to decode Indian lab ranges for ferritin, B12 and vitamin D."; // image description, matches the page OG text
// Image size recommended for Open Graph previews.
export const size = { width: 1200, height: 630 }; // width and height in pixels
// The image file type.
export const contentType = "image/png"; // PNG output

// The three markers shown as chips, with teal for adequate and amber for grey zone.
const CHIPS = [ // start of chips
  { label: "Ferritin  18 ng/mL", note: "Low stores", color: "#B45309", bg: "#FEF3C7" }, // same soft amber fill on every chip so none fade into the white canvas
  { label: "B12  240 pg/mL", note: "Grey zone", color: "#B45309", bg: "#FEF3C7" }, // same fill as the other chips; this is an OG image label only
  { label: "Vitamin D  22 ng/mL", note: "Low / disputed", color: "#B45309", bg: "#FEF3C7" }, // shorter OG label; the decoder still says Guidelines disagree
]; // end of chips

// The image itself.
export default function OpengraphImage() { // returns the rendered image
  return new ImageResponse( // build the PNG
    ( // start of the image layout
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#FAFAFA", padding: "56px 64px", fontFamily: "serif" }}> {/* full canvas with slightly tighter padding so the hook still fits */}
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, color: "#0F766E", textTransform: "uppercase", fontFamily: "sans-serif" }}>Chemical Static</div> {/* brand eyebrow, matches the landing page */}
        <div style={{ display: "flex", flexDirection: "column", fontSize: 64, color: "#111827", lineHeight: 1.15, maxWidth: 1040, fontWeight: 700 }}> {/* hook as the main headline, large enough to read in a WhatsApp thumbnail */}
          <div style={{ display: "flex" }}>{"You know you shouldn't take it personally."}</div> {/* line 1 of the hook, apostrophes kept in a JS string */}
          <div style={{ display: "flex" }}>{"So why can't you stop?"}</div> {/* line 2 of the hook, kept as one unit */}
        </div> {/* end of the two line hook */}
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
