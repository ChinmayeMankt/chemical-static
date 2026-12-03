// The single page of Chemical Static: hero, four sections, sources and footer.

import Cite from "@/components/Cite"; // inline citation markers
import Decoder from "@/components/Decoder"; // interactive lab report decoder
import Checklist from "@/components/Checklist"; // localStorage checklist
import ShareButtons from "@/components/ShareButtons"; // share row
import { SOURCES } from "@/data/sources"; // the numbered source list

// The three bridge cards for section 1, each with its evidence label and sources.
const BRIDGE = [ // start of cards
  { title: "Caffeine and anxiety", tag: "Trial evidence", body: "At high doses (400 to 750 mg in the pooled studies), caffeine raised anxiety in healthy adults and triggered panic attacks in about half of people with panic disorder. How sensitive you are depends partly on variation in the adenosine A2A receptor.", sources: ["klevebrant-2022", "lara-2010"] }, // card 1
  { title: "Low glucose and irritability", tag: "Observational", body: "Over 21 days, married adults with lower blood glucose showed more aggressive impulses toward their spouse. In a separate study of 9,142 daily reports, hunger was associated with more anger and irritability. Fast, and easy to trace to its cause.", sources: ["bushman-2014", "swami-2022"] }, // card 2
  { title: "Micronutrients and inflammation", tag: "Mixed evidence", body: "The same direction of effect, over weeks or months, with no meal or cup to blame. The evidence is mostly associations plus some trials, such as iron reducing fatigue in women with low ferritin. Slow, quiet, and easy to blame on your life.", sources: ["verdon-2003", "vaucher-2012", "osimo-2019"] }, // card 3
]; // end of cards

// The evidence labels used in the decoder, explained once.
const LABELS = [ // start of label list
  { name: "Guideline cutoff", text: "A number written into a guideline by WHO, NICE, IOM, AGA or a similar body." }, // label 1
  { name: "Trial evidence", text: "Supported by randomised trials, usually in a specific group." }, // label 2
  { name: "Guidelines disagree", text: "Major bodies use different numbers. We show each." }, // label 3
  { name: "No outcome evidence", text: "A common clinical target with no trial showing it improves how people feel." }, // label 4
  { name: "Mechanism only", text: "Biologically plausible, not yet shown to change outcomes." }, // label 5
]; // end of label list

// The page component.
export default function Home() { // renders the whole page
  return ( // start of markup
    <main className="mx-auto max-w-[44rem] px-5 pb-16 sm:px-6"> {/* narrow reading column, mobile first */}

      <header className="pb-12 pt-14 sm:pt-20"> {/* hero */}
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">Biochemistry and lab literacy</p> {/* eyebrow */}
        <h1 className="mt-3 font-serif text-5xl font-semibold tracking-tight text-gray-900 sm:text-6xl">Chemical Static</h1> {/* site title */}
        <p className="mt-4 font-serif text-xl leading-snug text-gray-700 sm:text-2xl">How to tell the difference between your actual life and a biological bottleneck.</p> {/* subtitle */}
        <p className="mt-6 text-[17px] leading-relaxed text-gray-700">Some fatigue, low mood, brain fog and restless worry come from correctable biochemistry rather than from your circumstances. This guide shows you how to read three common markers on an Indian lab report, what the evidence says about each number, and what to ask your doctor.</p> {/* lede */}
        <p className="mt-4 text-sm text-gray-500">By Chinmaye Mankatalia · B.Tech Biotechnology, Delhi Technological University · About a 6 minute read</p> {/* byline and read time */}
        <nav className="mt-8 flex flex-wrap gap-2 text-sm"> {/* section links */}
          <a href="#baseline" className="rounded-full bg-white px-3 py-1.5 ring-1 ring-gray-200 hover:ring-teal-600">1. Baseline drift</a> {/* link 1 */}
          <a href="#decoder" className="rounded-full bg-white px-3 py-1.5 ring-1 ring-gray-200 hover:ring-teal-600">2. Decode your report</a> {/* link 2 */}
          <a href="#load" className="rounded-full bg-white px-3 py-1.5 ring-1 ring-gray-200 hover:ring-teal-600">3. The invisible load</a> {/* link 3 */}
          <a href="#reset" className="rounded-full bg-white px-3 py-1.5 ring-1 ring-gray-200 hover:ring-teal-600">4. Reset checklist</a> {/* link 4 */}
        </nav> {/* end of section links */}
      </header> {/* end of hero */}

      <section id="baseline" className="scroll-mt-6 border-t border-gray-200 py-12"> {/* section 1 */}
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Section 1</p> {/* section number */}
        <h2 className="mt-2 font-serif text-3xl font-semibold text-gray-900">You are not your thoughts</h2> {/* section title */}
        <div className="prose-body mt-5 space-y-4"> {/* body text */}
          <p>Your brain does not report low ferritin as a number. It reports a feeling: tiredness, a shorter fuse, a sense that something is wrong. Several deficiencies produce symptoms that overlap with the symptoms of a hard stretch of life. NICE tells clinicians that vitamin B12 deficiency can be associated with depression, anxiety or psychosis.<Cite ids={["nice-ng239"]} /> Adults with iron deficiency anaemia have a higher later risk of anxiety and depression diagnoses.<Cite ids={["lee-2020"]} /> Inflammation can induce fatigue, low mood and withdrawal, a pattern researchers call sickness behaviour,<Cite ids={["dantzer-2008"]} /> and about a quarter of people with depression show low grade inflammation on a CRP test.<Cite ids={["osimo-2019"]} /></p> {/* paragraph 1 */}
          <p>The next step is an interpretation, not a measured finding. A mind that feels unwell looks for a reason, and the nearest reason is usually a person, a job or a memory. We call this <em>baseline drift</em>. It does not mean your circumstances are imaginary. It means a body state can turn up their volume.</p> {/* paragraph 2, labelled as interpretation */}
        </div> {/* end of body text */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3"> {/* bridge cards */}
          {BRIDGE.map((c) => ( /* one card each */
            <div key={c.title} className="rounded-xl border border-gray-200 bg-white p-4"> {/* the card */}
              <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">{c.tag}</span> {/* evidence tag */}
              <h3 className="mt-1 font-semibold text-gray-900">{c.title}</h3> {/* card title */}
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{c.body}<Cite ids={c.sources} /></p> {/* card text */}
            </div> /* end of card */
          ))} {/* end of cards */}
        </div> {/* end of bridge cards */}
        <blockquote className="mt-8 border-l-2 border-amber-400 bg-amber-50/60 px-5 py-4"> {/* callout */}
          <p className="font-serif text-xl leading-snug text-gray-900">Other people&apos;s words can land harder when your biological baseline is already strained. Biology does not decide how you respond, but it can change how loud the first reaction feels.</p> {/* callout text, softened to match the evidence */}
          <p className="mt-2 text-xs text-gray-500">The studies above show that body states can contribute to reactivity. They do not show that biology controls it.<Cite ids={["bushman-2014", "swami-2022", "klevebrant-2022"]} /></p> {/* evidence caveat under the callout */}
        </blockquote> {/* end of callout */}
      </section> {/* end of section 1 */}

      <section id="decoder" className="scroll-mt-6 border-t border-gray-200 py-12"> {/* section 2 */}
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Section 2</p> {/* section number */}
        <h2 className="mt-2 font-serif text-3xl font-semibold text-gray-900">Decode your lab report</h2> {/* section title */}
        <div className="prose-body mt-5 space-y-4"> {/* intro text */}
          <p>Reports from labs such as Dr Lal PathLabs, Thyrocare, SRL (now Agilus) and Metropolis print a reference range next to each value. That range comes from the lab and its method. It can differ from the cutoffs guidelines use to define deficiency, and guidelines sometimes differ from each other. The decoder reads your number against all of them and labels how strong the evidence is.</p> {/* intro paragraph */}
        </div> {/* end of intro */}
        <dl className="mt-6 grid gap-2 text-sm sm:grid-cols-2"> {/* evidence label legend */}
          {LABELS.map((l) => ( /* one entry per label */
            <div key={l.name} className="rounded-lg bg-white px-3 py-2 ring-1 ring-gray-200"><dt className="font-medium text-gray-800">{l.name}</dt><dd className="text-gray-600">{l.text}</dd></div> /* label name and meaning */
          ))} {/* end of legend entries */}
        </dl> {/* end of legend */}
        <div className="mt-8"><Decoder /></div> {/* the interactive decoder */}
      </section> {/* end of section 2 */}

      <section id="load" className="scroll-mt-6 border-t border-gray-200 py-12"> {/* section 3 */}
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Section 3</p> {/* section number */}
        <h2 className="mt-2 font-serif text-3xl font-semibold text-gray-900">The invisible load</h2> {/* section title */}
        <div className="prose-body mt-5 space-y-4"> {/* body text */}
          <p>Some people eat carefully and still feel off. Two background exposures in India are worth understanding, calmly and with claims sized to the evidence.</p> {/* intro */}
          <h3 className="pt-2 text-lg font-semibold text-gray-900">Pesticide residues</h3> {/* subheading */}
          <p>India runs a national surveillance programme, Monitoring of Pesticide Residues at National Level (MPRNL). Between 2023 and 2026 it tested 70,652 fruit and vegetable samples from 23 states and union territories. 2,223 of them (3.1%) had residues above the maximum residue limits set by FSSAI.<Cite ids={["mprnl-2026"]} /></p> {/* latest MPRNL figures */}
          <p>The 2017 to 18 report gives more detail. It screened for organophosphates, synthetic pyrethroids, carbamates, neonicotinoids and other groups. Residues were detected in 18.7% of 12,821 vegetable samples, including brinjal, okra, tomato, cabbage, cauliflower, green chilli and capsicum; 1.9% were above the legal limit, and 13.3% carried residues of non approved pesticides. Spices exceeded the limit more often: 133 of 761 samples.<Cite ids={["mprnl-2018"]} /></p> {/* 2017 to 18 detail */}
          <p>What does this mean for mood? Most evidence linking pesticides to depression comes from farm workers and poisoning cases, where exposure is far higher than through food, and a systematic review called that evidence very limited and inconclusive.<Cite ids={["freire-2013"]} /> We found no good evidence that residues at dietary levels cause low mood. Reducing them is a reasonable, cheap precaution, not an emergency.</p> {/* honest health framing */}
          <h3 className="pt-2 text-lg font-semibold text-gray-900">Fine particulate air pollution</h3> {/* subheading */}
          <p>WHO&apos;s 2021 air quality guideline sets an annual mean for PM2.5 of 5 µg/m³.<Cite ids={["who-aqg-2021"]} /> India&apos;s national standard is 40 µg/m³.<Cite ids={["naaqs-2009"]} /> A meta analysis found long term PM2.5 exposure associated with depression, with an odds ratio of 1.10 for every 10 µg/m³ increase.<Cite ids={["braithwaite-2019"]} /> Reviews describe how inhaled particles can promote inflammation in the brain.<Cite ids={["block-2009"]} /> That mechanism is plausible, but the human mood data are associations and cannot prove cause.</p> {/* PM2.5 paragraph */}
          <p>The useful frame is background noise. You cannot remove it, and it is unlikely to be the whole story. You can lower the parts that are cheap to lower, and you can check whether a measurable deficiency is adding to it.</p> {/* calm closing frame */}
        </div> {/* end of body text */}
      </section> {/* end of section 3 */}

      <section id="reset" className="scroll-mt-6 border-t border-gray-200 py-12"> {/* section 4 */}
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Section 4</p> {/* section number */}
        <h2 className="mt-2 font-serif text-3xl font-semibold text-gray-900">The low friction reset</h2> {/* section title */}
        <p className="prose-body mt-5">Three short lists. Your ticks stay on this device and are never sent anywhere.</p> {/* intro */}
        <div className="mt-6"><Checklist /></div> {/* the checklist */}
        <div className="mt-10 rounded-xl border border-gray-200 bg-white p-5"> {/* share box */}
          <h3 className="font-semibold text-gray-900">Send this to someone who keeps saying they are just tired</h3> {/* share heading */}
          <p className="mt-1 text-sm text-gray-600">The link preview is designed for WhatsApp.</p> {/* share note */}
          <div className="mt-4"><ShareButtons /></div> {/* share buttons */}
        </div> {/* end of share box */}
      </section> {/* end of section 4 */}

      <section id="sources" className="scroll-mt-6 border-t border-gray-200 py-12"> {/* sources */}
        <h2 className="font-serif text-2xl font-semibold text-gray-900">Sources</h2> {/* heading */}
        <p className="mt-2 text-sm text-gray-600">Every threshold in the decoder is stored with its source in one data file for auditing. Claims we could not source were left out.</p> {/* audit note */}
        <ol className="mt-6 space-y-3 text-sm"> {/* numbered list */}
          {SOURCES.map((s, i) => ( /* one entry per source */
            <li key={s.id} id={`src-${i + 1}`} className="scroll-mt-6 flex gap-3"> {/* entry with an anchor */}
              <span className="w-7 shrink-0 tabular-nums text-gray-400">[{i + 1}]</span> {/* citation number */}
              <span className="text-gray-700"><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-gray-900 underline decoration-gray-300 underline-offset-2 hover:decoration-teal-600">{s.title}</a>. {s.publisher}, {s.year}. <span className="text-gray-500">{s.kind}.</span></span> {/* title link, publisher, year and kind */}
            </li> /* end of entry */
          ))} {/* end of entries */}
        </ol> {/* end of list */}
      </section> {/* end of sources */}

      <footer className="border-t border-gray-200 pt-8 text-xs leading-relaxed text-gray-500"> {/* footer */}
        <p>Chemical Static is biochemistry and lab literacy education, not medical advice. It cannot diagnose or treat anything. Discuss your lab values with a physician.</p> {/* footer disclaimer */}
        <p className="mt-2">Written by Chinmaye Mankatalia (he/him), B.Tech Biotechnology, Delhi Technological University. <a href="https://github.com/ChinmayeMankt" className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">GitHub</a></p> {/* author credit */}
      </footer> {/* end of footer */}
    </main> /* end of page */
  ); // end of markup
} // end of Home
