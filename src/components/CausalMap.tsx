// A scannable map from exposure to brain action to felt experience; cards on mobile, rows on desktop.

import Cite from "@/components/Cite"; // inline citation markers
import { CAUSAL_ROWS } from "@/data/causalMap"; // the typed row data

// Muted colours for the evidence tag, chosen by strength only.
const TAG_STYLE = { // lookup from strength to classes
  firm: "bg-teal-50 text-teal-800 ring-teal-200", // best supported
  mixed: "bg-amber-50 text-amber-900 ring-amber-200", // association plus mechanism
  weak: "bg-gray-100 text-gray-700 ring-gray-300", // mechanism with unproven dose link
} as const; // end of lookup

// The map component.
export default function CausalMap() { // renders the four rows
  return ( // start of markup
    <div className="mt-8"> {/* wrapper */}
      <h3 className="font-serif text-2xl font-semibold text-gray-900">How biology becomes thought</h3> {/* map heading */}
      <p className="mt-2 text-sm leading-relaxed text-gray-600">Each row reads left to right: the exposure, what it does in the brain, and how that can feel. The feeling column says what it can feel like, not what it causes. Open Biochemistry and study details for the exact names and figures.</p> {/* how to read, plus a pointer to the drawers */}
      <div className="mt-4 hidden grid-cols-[10rem_1fr_1fr] gap-4 px-4 text-[11px] font-semibold uppercase tracking-wider text-gray-500 md:grid"> {/* column headers, desktop only */}
        <span>Exposure</span> {/* column 1 */}
        <span>What it does in the brain</span> {/* column 2 */}
        <span>How it can feel</span> {/* column 3 */}
      </div> {/* end of column headers */}
      <ul className="mt-3 space-y-3"> {/* one card on mobile, one row on desktop */}
        {CAUSAL_ROWS.map((r) => ( /* one entry per exposure */
          <li key={r.id} className="rounded-xl border border-gray-200 bg-white p-4 md:grid md:grid-cols-[10rem_1fr_1fr] md:gap-4"> {/* card that becomes a three column row */}
            <div> {/* exposure column */}
              <p className="font-semibold text-gray-900">{r.name}</p> {/* exposure name */}
              <p className="text-xs text-gray-500">{r.marker}</p> {/* the marker or measure */}
              <p className={`mt-2 inline-block rounded-md px-2 py-1 text-[11px] font-semibold leading-snug ring-1 ${TAG_STYLE[r.strength]}`}>{r.evidence}</p> {/* honest evidence tag */}
            </div> {/* end of exposure column */}
            <div className="mt-3 md:mt-0"> {/* brain column */}
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 md:hidden">What it does in the brain</p> {/* label shown on mobile only */}
              <p className="mt-1 text-sm leading-relaxed text-gray-700 md:mt-0">{r.brain}<Cite ids={r.brainSources} /></p> {/* plain English mechanism */}
            </div> {/* end of brain column */}
            <div className="mt-3 md:mt-0"> {/* feeling column */}
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 md:hidden">How it can feel</p> {/* label shown on mobile only */}
              <p className="mt-1 text-sm leading-relaxed text-gray-700 md:mt-0">{r.feel}<Cite ids={r.feelSources} /></p> {/* can feel like wording */}
            </div> {/* end of feeling column */}
            {r.technical && ( /* only render a drawer when technical text is present */
              <details className="mt-3 rounded-lg bg-[#FAFAFA] px-3 py-2 text-sm text-gray-600 ring-1 ring-gray-200 md:col-span-3"> {/* full width drawer under the three columns */}
                <summary className="cursor-pointer font-medium text-gray-700">Biochemistry &amp; study details</summary> {/* collapsed by default; label as specified */}
                <p className="mt-2 leading-relaxed">{r.technical}<Cite ids={r.technicalSources ?? []} /></p> {/* exact biochemistry and statistics */}
              </details> /* end of the drawer */
            )} {/* end of optional drawer */}
          </li> /* end of card or row */
        ))} {/* end of entries */}
      </ul> {/* end of list */}
    </div> /* end of wrapper */
  ); // end of markup
} // end of CausalMap
