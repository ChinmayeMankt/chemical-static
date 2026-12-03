"use client"; // this component runs in the browser because it reacts to typing and clicks

import { useMemo, useState } from "react"; // React hooks for state and derived values
import { MARKERS, findBand, toPrimaryUnit, type Band, type BandState, type Marker, type Sex } from "@/data/thresholds"; // threshold data and helpers
import Cite from "@/components/Cite"; // inline citation markers

// Colour classes for each band state: teal for adequate, amber for low or grey, slate for high. No red.
const STATE_STYLES: Record<BandState, { chip: string; bar: string; word: string }> = { // map of state to classes
  low: { chip: "bg-amber-100 text-amber-900 ring-amber-300", bar: "bg-amber-500", word: "Below" }, // low readings
  grey: { chip: "bg-amber-50 text-amber-800 ring-amber-200", bar: "bg-amber-300", word: "Grey zone" }, // grey zone readings
  adequate: { chip: "bg-teal-50 text-teal-900 ring-teal-200", bar: "bg-teal-500", word: "Adequate" }, // adequate readings
  high: { chip: "bg-slate-100 text-slate-800 ring-slate-300", bar: "bg-slate-500", word: "Above" }, // high readings
}; // end of the style map

// Per marker input state: the text typed and the unit chosen.
interface Entry { text: string; unit: string } // one marker's input

// An illustrative "lab normal" report used as a teaching example, not a real patient.
const EXAMPLE_PRESET: Record<string, Entry> = { // values in each marker's primary unit
  ferritin: { text: "18", unit: "ng/mL" }, // often prints as normal on Indian reports, below several evidence based cutoffs
  b12: { text: "240", unit: "pg/mL" }, // inside the NICE indeterminate grey zone
  vitd: { text: "22", unit: "ng/mL" }, // IOM and the 2011 Endocrine Society guideline disagree here
}; // end of the example preset

// Which preset button is selected: the teaching example, a cleared form, or the reader's own edits.
type PresetMode = "example" | "clear" | "custom"; // the three modes of the button bar

// Build empty entries in each marker's primary unit, used by Clear / Enter mine.
function emptyEntries(): Record<string, Entry> { // returns blank fields keyed by marker id
  return Object.fromEntries(MARKERS.map((m) => [m.id, { text: "", unit: m.primaryUnit }])); // units reset to the defaults
} // end of emptyEntries

// Build the starting entries from the illustrative example so a reader without a report can see the grey zones at once.
function initialEntries(): Record<string, Entry> { // returns entries keyed by marker id
  return { ...EXAMPLE_PRESET }; // start on the teaching example; units are already the defaults
} // end of initialEntries

// Work out the reading in primary units and its band; returns undefined when the input is empty or invalid.
function readEntry(marker: Marker, entry: Entry, sex: Sex): { value: number; band: Band } | undefined { // returns value and band
  const raw = parseFloat(entry.text); // turn the typed text into a number
  if (Number.isNaN(raw) || raw < 0) return undefined; // ignore empty or negative input
  const value = toPrimaryUnit(marker, raw, entry.unit); // convert to the unit the bands use
  const band = findBand(marker, value, sex); // look up which band the value falls in
  return band ? { value, band } : undefined; // return both when a band matched
} // end of readEntry

// Round a number for display without trailing noise.
function fmt(n: number): string { // returns a short string
  return Number.isInteger(n) ? String(n) : n.toFixed(1); // whole numbers stay whole, others get one decimal
} // end of fmt

// The decoder component.
export default function Decoder() { // renders the interactive lab report decoder
  const [sex, setSex] = useState<Sex>("female"); // selected sex for sex specific ferritin cutoffs
  const [entries, setEntries] = useState<Record<string, Entry>>(initialEntries); // typed values and units
  const [preset, setPreset] = useState<PresetMode>("example"); // which button in the preset bar is active
  const [copied, setCopied] = useState(false); // whether the questions were just copied

  // Read every marker once per render so the cards and summary agree.
  const readings = useMemo(() => MARKERS.map((m) => ({ marker: m, reading: readEntry(m, entries[m.id], sex) })), [entries, sex]); // list of marker plus reading

  // Update one marker's typed text and mark the form as the reader's own values.
  const setText = (id: string, text: string) => { // keep the unit, change the text
    setEntries((prev) => ({ ...prev, [id]: { ...prev[id], text } })); // write the new number
    setPreset("custom"); // the example button should no longer look selected
  }; // end of setText

  // Change one marker's unit and convert the current value so the reading stays the same.
  const setUnit = (marker: Marker, unit: string) => { // update with conversion
    setEntries((prev) => { // write the converted value
      const old = prev[marker.id]; // the current entry
      const raw = parseFloat(old.text); // the current number
      const from = marker.units.find((u) => u.unit === old.unit)?.toPrimary ?? 1; // factor from the old unit
      const to = marker.units.find((u) => u.unit === unit)?.toPrimary ?? 1; // factor from the new unit
      const text = Number.isNaN(raw) ? old.text : fmt((raw * from) / to); // convert only when there is a number
      return { ...prev, [marker.id]: { text, unit } }; // save the converted text and the new unit
    }); // end of the state updater
    setPreset("custom"); // a unit change is also the reader's own input
  }; // end of setUnit

  // Count readings by state for the summary card.
  const counts = readings.reduce((acc, r) => { if (r.reading) acc[r.reading.band.state] += 1; return acc; }, { low: 0, grey: 0, adequate: 0, high: 0 } as Record<BandState, number>); // tally of states
  const total = readings.filter((r) => r.reading).length; // how many markers have a valid value

  // Build the plain English summary sentence from the counts.
  const summary = (() => { // returns a sentence
    if (total === 0) return "Enter at least one value to see a summary."; // nothing entered
    const parts: string[] = []; // sentence fragments
    if (counts.low + counts.grey > 0) parts.push(`${counts.low + counts.grey} of ${total} readings sit below a guideline cutoff or in a zone where the lab range and the evidence can disagree. That is a reason for one focused conversation with your doctor, not for alarm.`); // low or grey readings
    if (counts.high > 0) parts.push(`${counts.high === 1 ? "One reading is" : `${counts.high} readings are`} above a screening cutoff. High values usually need a second test before anyone can say what they mean.`); // high readings
    if (counts.adequate === total) parts.push("Every reading sits clear of the grey zones described here. If you still feel off, that is useful too: it moves the conversation toward thyroid, sleep, mood and circumstances."); // all adequate
    return parts.join(" "); // join into one paragraph
  })(); // run immediately

  // Collect the questions for the doctor, without duplicates.
  const questions = Array.from(new Set(readings.flatMap((r) => (r.reading ? r.reading.band.ask : [])))); // unique questions across markers

  // Copy results and questions to the clipboard, with a fallback for older browsers.
  const copyQuestions = async () => { // runs on button click
    const lines = readings.filter((r) => r.reading).map((r) => `• ${r.marker.name}: ${fmt(r.reading!.value)} ${r.marker.primaryUnit} (${r.reading!.band.label})`); // one line per result
    const text = [`Questions for my doctor`, ``, `My results:`, ...lines, ``, `What I would like to ask:`, ...questions.map((q, i) => `${i + 1}. ${q}`), ``, `Prepared with Chemical Static, a lab literacy guide. Education only, not medical advice.`].join("\n"); // full clipboard text
    try { await navigator.clipboard.writeText(text); } // modern clipboard API
    catch { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); } // older fallback using a hidden text box
    setCopied(true); // show the confirmation
    setTimeout(() => setCopied(false), 2500); // hide it after a moment
  }; // end of copyQuestions

  return ( // start of markup
    <div className="space-y-6"> {/* vertical stack for the whole decoder */}
      <p className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600"> {/* inline education note */}
        <strong className="font-semibold text-slate-800">Education only.</strong> This decoder explains biochemistry and lab literacy. It is not medical advice and cannot diagnose anything. Discuss your lab values with a physician. {/* the note text */}
      </p> {/* end of note */}

      <div className="flex flex-wrap items-center gap-2"> {/* preset button bar */}
        <button type="button" onClick={() => { setEntries({ ...EXAMPLE_PRESET }); setPreset("example"); }} aria-pressed={preset === "example"} className={`rounded-full px-4 py-1.5 text-sm ring-1 transition ${preset === "example" ? "bg-slate-900 text-white ring-slate-900" : "bg-white text-slate-700 ring-slate-300 hover:ring-slate-400"}`}>Example: &quot;Lab normal&quot; Indian report</button> {/* loads the teaching example and resets units to the defaults */}
        <button type="button" onClick={() => { setEntries(emptyEntries()); setPreset("clear"); }} aria-pressed={preset === "clear"} className={`rounded-full px-4 py-1.5 text-sm ring-1 transition ${preset === "clear" ? "bg-slate-900 text-white ring-slate-900" : "bg-white text-slate-700 ring-slate-300 hover:ring-slate-400"}`}>Clear / Enter mine</button> {/* blanks the fields and resets units so the reader can type a real report */}
      </div> {/* end of preset button bar */}
      <p className="text-sm text-slate-500">{preset === "example" ? "Illustrative example, not a real patient. These numbers can print as normal on an Indian report while still sitting in a grey zone. Replace them with your own values when you have them." : "Enter the numbers on your report and pick the unit your lab used."}</p> {/* explains the example, or prompts for a real report */}

      <fieldset className="flex flex-wrap items-center gap-3"> {/* sex toggle group */}
        <legend className="mb-2 w-full text-sm font-medium text-slate-700">Sex (changes the WHO upper cutoff for ferritin)</legend> {/* label for the toggle */}
        {(["female", "male"] as Sex[]).map((s) => ( /* one button per option */
          <button key={s} type="button" onClick={() => setSex(s)} aria-pressed={sex === s} className={`rounded-full px-4 py-1.5 text-sm ring-1 transition ${sex === s ? "bg-slate-900 text-white ring-slate-900" : "bg-white text-slate-700 ring-slate-300 hover:ring-slate-400"}`}> {/* the toggle button, dark when selected */}
            {s === "female" ? "Female" : "Male"} {/* button text */}
          </button> /* end of button */
        ))} {/* end of buttons */}
        <span className="text-xs text-slate-500">WHO uses 150 ng/mL for menstruating women and 200 for men and women who no longer menstruate.<Cite ids={["who-ferritin-2020"]} /></span> {/* explains the cutoff difference */}
      </fieldset> {/* end of toggle group */}


      <div className="grid gap-5"> {/* stack of marker cards */}
        {readings.map(({ marker, reading }) => { /* one card per marker */
          const entry = entries[marker.id]; // this marker's input state
          const factor = marker.units.find((u) => u.unit === entry.unit)?.toPrimary ?? 1; // conversion factor for the slider range
          const style = reading ? STATE_STYLES[reading.band.state] : undefined; // colour classes for the result
          return ( // card markup
            <article key={marker.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"> {/* the card */}
              <header className="flex flex-wrap items-baseline justify-between gap-2"> {/* title row */}
                <h3 className="text-lg font-semibold text-slate-900">{marker.name}</h3> {/* marker name */}
                <span className="text-xs text-slate-500">On reports: {marker.reportName}</span> {/* how labs print it */}
              </header> {/* end of title row */}

              <div className="mt-4 flex flex-wrap items-center gap-3"> {/* input row */}
                <label className="sr-only" htmlFor={`${marker.id}-num`}>{marker.name} value</label> {/* hidden label for screen readers */}
                <input id={`${marker.id}-num`} inputMode="decimal" value={entry.text} onChange={(e) => setText(marker.id, e.target.value)} className="w-28 rounded-md border border-slate-300 px-3 py-2 text-base tabular-nums focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20" /> {/* number box */}
                <label className="sr-only" htmlFor={`${marker.id}-unit`}>{marker.name} unit</label> {/* hidden label for the unit picker */}
                <select id={`${marker.id}-unit`} value={entry.unit} onChange={(e) => setUnit(marker, e.target.value)} className="rounded-md border border-slate-300 bg-white px-2 py-2 text-sm"> {/* unit picker */}
                  {marker.units.map((u) => <option key={u.unit} value={u.unit}>{u.unit}</option>)} {/* one option per unit */}
                </select> {/* end of unit picker */}
                {entry.unit !== marker.primaryUnit && reading && <span className="text-xs text-slate-500">= {fmt(reading.value)} {marker.primaryUnit}</span>} {/* shows the converted value when a non primary unit is used */}
              </div> {/* end of input row */}

              <input aria-label={`${marker.name} slider`} type="range" min={0} max={Math.round(marker.sliderMax / factor)} step={marker.step} value={Math.min(parseFloat(entry.text) || 0, Math.round(marker.sliderMax / factor))} onChange={(e) => setText(marker.id, e.target.value)} className="mt-4 w-full accent-teal-700" /> {/* slider kept in sync with the number box */}

              {reading && style ? ( /* show the result when the value is valid */
                <div className="mt-4 space-y-3"> {/* result block */}
                  <div className="flex flex-wrap items-center gap-2"> {/* chip row */}
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ring-1 ${style.chip}`}><span className={`h-2 w-2 rounded-full ${style.bar}`} />{reading.band.label}</span> {/* band label chip with a coloured dot */}
                    <span className="rounded-full bg-slate-50 px-2.5 py-1 text-xs text-slate-600 ring-1 ring-slate-200">{reading.band.evidence}</span> {/* evidence strength label */}
                  </div> {/* end of chip row */}
                  <p className="text-[15px] leading-relaxed text-slate-700">{reading.band.meaning}<Cite ids={reading.band.sources} /></p> {/* what the number means, with citations */}
                </div> /* end of result block */
              ) : ( /* otherwise prompt for a number */
                <p className="mt-4 text-sm text-slate-500">Enter a number to see what it means.</p> /* prompt text */
              )} {/* end of result switch */}

              <details className="mt-4 text-sm text-slate-600"> {/* collapsible background */}
                <summary className="cursor-pointer font-medium text-slate-700">Background on {marker.name}</summary> {/* toggle label */}
                <p className="mt-2 leading-relaxed">{marker.context}<Cite ids={marker.contextSources} /></p> {/* sourced background paragraph */}
              </details> {/* end of background */}
            </article> /* end of card */
          ); // end of card markup
        })} {/* end of cards */}
      </div> {/* end of stack */}

      <section aria-live="polite" className="rounded-xl border border-slate-200 bg-slate-900 p-6 text-slate-100"> {/* summary card, announced to screen readers when it changes */}
        <p className="text-xs uppercase tracking-widest text-teal-300">Your summary</p> {/* eyebrow label */}
        <h3 className="mt-1 text-xl font-semibold">Floor or margin?</h3> {/* summary heading */}
        <p className="mt-2 text-sm text-slate-300">A lab range tells you whether you are above the floor. The evidence tells you whether you have margin.</p> {/* framing line */}
        <ul className="mt-4 space-y-2"> {/* one line per marker */}
          {readings.map(({ marker, reading }) => ( /* each marker */
            <li key={marker.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2 text-sm"> {/* the line */}
              <span>{marker.name}</span> {/* marker name */}
              <span className="tabular-nums text-slate-300">{reading ? `${fmt(reading.value)} ${marker.primaryUnit} · ${reading.band.label}` : "not entered"}</span> {/* value and band */}
            </li> /* end of line */
          ))} {/* end of lines */}
        </ul> {/* end of list */}
        <p className="mt-4 leading-relaxed">{summary}</p> {/* the plain English summary */}
        <button type="button" onClick={copyQuestions} disabled={total === 0} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-teal-400 disabled:opacity-50"> {/* copy button */}
          {copied ? "Copied to clipboard" : "Copy questions for my doctor"} {/* button text changes after copying */}
        </button> {/* end of copy button */}
        <p className="mt-3 text-xs text-slate-400">Copies your values and {questions.length} questions as plain text you can paste into WhatsApp or notes.</p> {/* explains what gets copied */}
      </section> {/* end of summary card */}
    </div> /* end of decoder */
  ); // end of markup
} // end of Decoder
