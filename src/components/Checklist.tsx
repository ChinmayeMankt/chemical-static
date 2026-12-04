"use client"; // runs in the browser because it reads and writes localStorage

import { useEffect, useState } from "react"; // React hooks for state and side effects
import { CHECKLIST } from "@/data/checklist"; // the checklist content
import Cite from "@/components/Cite"; // inline citation markers

// The key under which ticks are saved on this device.
const STORAGE_KEY = "chemical-static:checklist:v1"; // versioned so the format can change later

// The checklist component.
export default function Checklist() { // renders the three groups with saved ticks
  const [checked, setChecked] = useState<Record<string, boolean>>({}); // which items are ticked
  const [loaded, setLoaded] = useState(false); // whether saved ticks have been read yet

  // On first load, read saved ticks from this device.
  useEffect(() => { // runs once after the page appears
    try { const saved = localStorage.getItem(STORAGE_KEY); if (saved) setChecked(JSON.parse(saved)); } // restore saved ticks if any
    catch { /* storage can be blocked in private modes; the checklist still works without saving */ } // ignore storage errors
    setLoaded(true); // mark that loading finished
  }, []); // empty list means run once

  // Whenever ticks change after loading, save them.
  useEffect(() => { // runs after each change
    if (!loaded) return; // do not overwrite saved data before it is read
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(checked)); } // save ticks
    catch { /* ignore storage errors */ } // storage might be full or blocked
  }, [checked, loaded]); // rerun when ticks or load state change

  // Flip one item's tick.
  const toggle = (id: string) => setChecked((prev) => ({ ...prev, [id]: !prev[id] })); // invert the value for this id

  // Count ticks for the progress line.
  const totalItems = CHECKLIST.reduce((n, g) => n + g.items.length, 0); // all items across groups
  const done = CHECKLIST.reduce((n, g) => n + g.items.filter((i) => checked[`${g.id}.${i.id}`]).length, 0); // ticked items

  return ( // start of markup
    <div className="space-y-8"> {/* vertical stack */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600"> {/* progress row */}
        <span>{done} of {totalItems} done · saved on this device only</span> {/* progress text */}
        <button type="button" onClick={() => setChecked({})} className="text-slate-500 underline decoration-slate-300 underline-offset-4 hover:text-slate-800">Clear all</button> {/* reset button */}
      </div> {/* end of progress row */}
      {CHECKLIST.map((group) => ( /* one block per group */
        <div key={group.id} className="rounded-xl border border-slate-200 bg-white p-5"> {/* group card */}
          <h3 className="text-lg font-semibold text-slate-900">{group.title}</h3> {/* group heading */}
          <p className="mt-1 text-sm text-slate-500">{group.intro}</p> {/* group intro */}
          <ul className="mt-4 space-y-3"> {/* list of items */}
            {group.items.map((item) => { /* one row per item */
              const key = `${group.id}.${item.id}`; // unique storage key for this item
              return ( // row markup
                <li key={key}> {/* list item */}
                  <label className="flex cursor-pointer gap-3 rounded-lg p-2 hover:bg-slate-50"> {/* whole row is clickable */}
                    <input type="checkbox" checked={!!checked[key]} onChange={() => toggle(key)} className="mt-1 h-4 w-4 shrink-0 accent-teal-700" /> {/* the checkbox */}
                    <span> {/* text block */}
                      <span className={`block font-medium ${checked[key] ? "text-slate-400 line-through" : "text-slate-800"}`}>{item.label}</span> {/* item label, struck through when done */}
                      <span className="mt-0.5 block text-sm leading-relaxed text-slate-600">{item.detail}<Cite ids={item.sources} /></span> {/* sourced detail */}
                    </span> {/* end of text block */}
                  </label> {/* end of row */}
                </li> /* end of list item */
              ); // end of row markup
            })} {/* end of rows */}
          </ul> {/* end of list */}
          {group.note && <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">{group.note.text}<Cite ids={group.note.sources} /></p>} {/* optional honest caveat */}
          {group.notes && ( /* only groups with longer detail get a drawer */
            <details className="mt-4 rounded-lg bg-[#FAFAFA] px-3 py-2 text-sm text-gray-600 ring-1 ring-gray-200"> {/* collapsed by default */}
              <summary className="cursor-pointer font-medium text-gray-700">Study &amp; guideline notes</summary> {/* drawer title as specified */}
              {group.notes.map((n) => ( /* one paragraph per note */
                <p key={n.text} className="mt-2 leading-relaxed">{n.text}<Cite ids={n.sources} /></p> /* the note with its citations */
              ))} {/* end of notes */}
            </details> /* end of the drawer */
          )} {/* end of optional drawer */}
        </div> /* end of group card */
      ))} {/* end of groups */}
    </div> /* end of stack */
  ); // end of markup
} // end of Checklist
