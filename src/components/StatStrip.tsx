// A row of three stat cards: a large serif number, a short caption and an inline citation.

import Cite from "@/components/Cite"; // inline citation markers (unchanged Cite system)

// The shape of one stat card.
export interface Stat { // one card in the strip
  value: string; // the large number or phrase, for example "18.7%"
  caption: string; // one or two short sentences saying what the number is
  sources: string[]; // ids from sources.ts that back the caption
} // end of the Stat shape

// The strip component.
export default function StatStrip({ stats }: { stats: Stat[] }) { // renders the cards side by side on wide screens
  return ( // start of markup
    <div className="mt-8 grid gap-3 sm:grid-cols-3"> {/* one column on phones, three on wider screens */}
      {stats.map((s) => ( /* one card per stat */
        <div key={s.value} className="rounded-xl border border-gray-200 bg-white p-4"> {/* white card with a hairline border */}
          <p className="font-serif text-3xl font-semibold tabular-nums leading-tight text-gray-900">{s.value}</p> {/* large stat in serif with even digit widths */}
          <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.caption}<Cite ids={s.sources} /></p> {/* short caption with its citation */}
        </div> /* end of card */
      ))} {/* end of cards */}
    </div> /* end of strip */
  ); // end of markup
} // end of StatStrip
