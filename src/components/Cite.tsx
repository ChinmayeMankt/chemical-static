// Renders inline citation markers like [3] that jump to the Sources section.

import { sourceNumber, sourceById } from "@/data/sources"; // lookups for citation numbers and titles

// Props: the list of source ids to cite at this spot.
interface CiteProps { ids: string[] } // ids to show as markers

// The Cite component itself.
export default function Cite({ ids }: CiteProps) { // renders one or more markers
  if (ids.length === 0) return null; // nothing to show when no source is given
  return ( // start of markup
    <sup className="ml-0.5 whitespace-nowrap text-[0.7em] font-medium"> {/* small raised text that never wraps */}
      {ids.map((id) => ( /* one link per source */
        <a key={id} href={`#src-${sourceNumber(id)}`} title={sourceById(id).title} className="text-teal-700 no-underline hover:underline"> {/* link to the source entry, with the title on hover */}
          [{sourceNumber(id)}] {/* the bracketed number */}
        </a> /* end of the link */
      ))} {/* end of the list of links */}
    </sup> /* end of the raised text */
  ); // end of markup
} // end of Cite
