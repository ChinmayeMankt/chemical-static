// The single page of Chemical Static: hero, four sections, sources and footer.

import Cite from "@/components/Cite"; // inline citation markers
import Decoder from "@/components/Decoder"; // interactive lab report decoder
import CausalMap from "@/components/CausalMap"; // exposure to brain to feeling map
import Checklist from "@/components/Checklist"; // localStorage checklist
import ShareButtons from "@/components/ShareButtons"; // share row
import { SOURCES } from "@/data/sources"; // the numbered source list

// The three bridge cards for section 1, each with its evidence label and sources.
const BRIDGE = [ // start of cards
  { title: "Caffeine and anxiety", tag: "Trial evidence", body: "At high doses (400 to 750 mg in the pooled studies), caffeine raised anxiety in healthy adults and triggered panic attacks in about half of people with panic disorder. How sensitive you are depends partly on genetic differences in how the brain responds to caffeine.", sources: ["klevebrant-2022", "lara-2010"] }, // card 1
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
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">Chemical Static</p> {/* brand eyebrow, small uppercase teal */}
        <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.15] tracking-tight text-gray-900 sm:text-5xl">You know you shouldn&apos;t take it personally. So why can&apos;t you stop?</h1> {/* hook as the main headline, matches the OG image */}
        <p className="mt-4 font-serif text-xl leading-snug text-gray-700 sm:text-2xl">How to tell the difference between your actual life and a biological bottleneck.</p> {/* one line subtitle */}
        <p className="mt-6 text-[17px] leading-relaxed text-gray-700">You want easy, genuine friendships and you know when feedback is fair, yet you still catch yourself reading too much into people&apos;s tone, feeling self conscious, or pulling away. Sometimes that gap is not a personality flaw, it is a biological baseline running on thin margins.</p> {/* two sentence lede on criticism and friendships; "over-reading" and the semicolon rephrased */}
        <p className="mt-4 text-sm text-gray-500">By Chinmaye Mankatalia · B.Tech Biotechnology, DTU</p> {/* minimal byline; full credentials stay in the footer */}
        <nav className="mt-8 flex flex-wrap gap-2 text-sm"> {/* section links */}
          <a href="#baseline" className="rounded-full bg-white px-3 py-1.5 ring-1 ring-gray-200 hover:ring-teal-600">1. Baseline drift</a> {/* link 1 */}
          <a href="#decoder" className="rounded-full bg-white px-3 py-1.5 ring-1 ring-gray-200 hover:ring-teal-600">2. Decode your report</a> {/* link 2 */}
          <a href="#load" className="rounded-full bg-white px-3 py-1.5 ring-1 ring-gray-200 hover:ring-teal-600">3. The invisible load</a> {/* link 3 */}
          <a href="#reset" className="rounded-full bg-white px-3 py-1.5 ring-1 ring-gray-200 hover:ring-teal-600">4. Reset checklist</a> {/* link 4 */}
        </nav> {/* end of section links */}
      </header> {/* end of hero */}

      <section id="baseline" className="scroll-mt-6 border-t border-gray-200 py-12"> {/* section 1 */}
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Section 1</p> {/* section number */}
        <h2 className="mt-2 font-serif text-3xl font-semibold text-gray-900">When your baseline runs thin</h2> {/* section title, does not repeat the new h1 */}
        <div className="prose-body mt-5 space-y-4"> {/* lived experience, two short paragraphs */}
          <p>Someone offers ordinary, fair criticism, or a passing remark. Rationally, you can see that it is reasonable and should not stay with you. In the body, the reaction is different. You replay the moment for hours, and you cannot talk yourself out of the sting. The same tightness can show up when you are trying to build new friendships or keep the ones you already have. When your brain is busy monitoring how you come across and bracing for rejection, it is hard to be relaxed, present and easy to connect with, even when you genuinely want real friendships and belonging.</p> {/* paragraph 1: fair criticism, plus the cost to building and keeping friendships when the brain is busy monitoring and bracing */}
          <p>Most people treat this as low confidence, overthinking, or being bad with people. A more precise frame is a margin problem in the body. When iron stores (ferritin) or other micronutrients are depleted, or the system carries a low grade inflammatory or environmental load, the room you have for ordinary social friction may shrink. Other people&apos;s words and silences then carry weight you know they do not deserve. This is not because your reasoning failed. It is because your physiology is running on thin margins.</p> {/* paragraph 2: the pivot from self blame to a thinner biological margin */}
        </div> {/* end of the lived experience */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3"> {/* bridge cards, placed before the immunology paragraph */}
          {BRIDGE.map((c) => ( /* one card each */
            <div key={c.title} className="rounded-xl border border-gray-200 bg-white p-4"> {/* the card */}
              <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">{c.tag}</span> {/* evidence tag */}
              <h3 className="mt-1 font-semibold text-gray-900">{c.title}</h3> {/* card title */}
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{c.body}<Cite ids={c.sources} /></p> {/* card text */}
            </div> /* end of card */
          ))} {/* end of cards */}
        </div> {/* end of bridge cards */}
        <div className="prose-body mt-8 space-y-4"> {/* scientific payoff, after the cards */}
          <p>Immunology offers the most direct account of how such a margin could work. When the immune system is active, immune signalling molecules act on the brain and produce what researchers call sickness behaviour: tiredness, low mood, and withdrawal from the social environment.<Cite ids={["dantzer-2008"]} /> In experiments, healthy adults given a brief inflammatory challenge reported more social disconnection and low mood.<Cite ids={["eisenberger-2010"]} /> In a similar experiment, brain regions that respond to threat also reacted more strongly to negative social feedback.<Cite ids={["muscatell-2016"]} /> One reading of this, which goes beyond what the experiments measured, is that ordinary friendships and fair acceptance can then feel harder to trust than they are.</p> {/* claims stay inside the abstracts; the friendship trust line is labelled as interpretation */}
        </div> {/* end of the payoff */}
        <p className="mt-6 rounded-lg bg-white px-4 py-3 text-sm leading-relaxed text-gray-600 ring-1 ring-gray-200"> {/* short caveat placed right after the payoff */}
          <span className="mr-2 inline-block text-[11px] font-semibold uppercase tracking-wider text-teal-700">Mechanism only</span> {/* evidence label */}
          Those findings come from experiments that briefly raised inflammation in healthy adults. Whether low iron, low B12, polluted air or pesticide residues produce the same state in daily life has not been shown, and biology is not the only cause of this self awareness. {/* two sentences; the experiments used a brief challenge in healthy adults */}
        </p> {/* end of the caveat */}
        <CausalMap /> {/* the four row causal map, after the caveat */}
        <blockquote className="mt-8 border-l-2 border-amber-400 bg-amber-50/60 px-5 py-4"> {/* callout */}
          <p className="font-serif text-xl leading-snug text-gray-900">Biology does not build friendships or decide how you respond, but a strained baseline turns ordinary social life into work. Clearing the static gives you back the bandwidth to actually be present with people.</p> {/* callout text: defense and upside, framed as clearing friction, not as creating social skill */}
          <p className="mt-2 text-xs text-gray-500">The studies above show that body states can contribute to reactivity. They do not show that biology builds friendships, and the idea that clearing a strained baseline gives back social bandwidth is an interpretation, not a measured finding.<Cite ids={["bushman-2014", "swami-2022", "klevebrant-2022"]} /></p> {/* evidence caveat kept underneath; adjusted so the upside line is labelled as interpretation */}
        </blockquote> {/* end of callout */}
      </section> {/* end of section 1 */}

      <section id="decoder" className="scroll-mt-6 border-t border-gray-200 py-12"> {/* section 2 */}
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Section 2</p> {/* section number */}
        <h2 className="mt-2 font-serif text-3xl font-semibold text-gray-900">Decode your lab report</h2> {/* section title */}
        <div className="prose-body mt-5 space-y-4"> {/* intro text */}
          <p>Reports from labs such as Dr Lal PathLabs, Thyrocare, SRL (now Agilus) and Metropolis print a reference range next to each value. That range comes from the lab and its method. It can differ from the cutoffs guidelines use to define deficiency, and guidelines sometimes differ from each other. The decoder reads your number against all of them and labels how strong the evidence is.</p> {/* intro paragraph */}
        </div> {/* end of intro */}
        <div className="mt-8"><Decoder /></div> {/* the interactive decoder, shown before the label legend so it appears sooner on a phone */}
        <details className="mt-6 rounded-lg bg-white px-4 py-3 text-sm ring-1 ring-gray-200"> {/* collapsed legend, one line until opened */}
          <summary className="cursor-pointer font-medium text-gray-800">How evidence labels work</summary> {/* disclosure title */}
          <dl className="mt-3 grid gap-2 sm:grid-cols-2"> {/* evidence label legend */}
            {LABELS.map((l) => ( /* one entry per label */
              <div key={l.name} className="rounded-lg bg-[#FAFAFA] px-3 py-2 ring-1 ring-gray-200"><dt className="font-medium text-gray-800">{l.name}</dt><dd className="text-gray-600">{l.text}</dd></div> /* label name and meaning */
            ))} {/* end of legend entries */}
          </dl> {/* end of legend */}
        </details> {/* end of the collapsed legend */}
      </section> {/* end of section 2 */}

      <section id="load" className="scroll-mt-6 border-t border-gray-200 py-12"> {/* section 3 */}
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Section 3</p> {/* section number */}
        <h2 className="mt-2 font-serif text-3xl font-semibold text-gray-900">The invisible load</h2> {/* section title */}
        <div className="prose-body mt-5 space-y-4"> {/* body text */}
          <p>Some people eat carefully and still feel off. Two background exposures in India are worth understanding, calmly and with claims sized to the evidence.</p> {/* intro */}
          <p>A hypothesis, not a measured finding, is that chronic pesticide residues and fine particle air pollution (PM2.5) can add to the same shrinking of emotional margin if they contribute to a low grade inflammatory load.<Cite ids={["block-2009", "braithwaite-2019", "osimo-2019"]} /></p> {/* one bridging sentence; the pesticide dose caveat is stated once below */}
          <h3 className="pt-2 text-lg font-semibold text-gray-900">Pesticide residues</h3> {/* subheading */}
          <p>Why do pesticides belong in a guide to your brain baseline at all? Insecticides are neuroactive by design. They are built to disrupt insect nervous systems through pathways that humans partly share.<Cite ids={["colovic-2013", "soderlund-2012"]} /></p> {/* why they are here, two to three sentences, exact molecular names stay in the notes drawer */}
          <p>India runs a national surveillance programme, Monitoring of Pesticide Residues at National Level (MPRNL). Between 2023 and 2026 it tested 70,652 fruit and vegetable samples from 23 states and union territories. 2,223 of them (3.1%) had residues above the maximum residue limits set by FSSAI.<Cite ids={["mprnl-2026"]} /></p> {/* latest MPRNL figures */}
          <p>The 2017 to 18 report is cited here as a large scale public Indian government surveillance baseline, not as a complete map of what any one household eats. It screened for organophosphates, synthetic pyrethroids, carbamates, neonicotinoids and other groups. Residues were detected in 18.7% of 12,821 vegetable samples, including brinjal, okra, tomato, cabbage, cauliflower, green chilli and capsicum; 1.9% were above the legal limit, and 13.3% carried residues of non approved pesticides. Spices exceeded the limit more often: 133 of 761 samples.<Cite ids={["mprnl-2018"]} /></p> {/* 2017 to 18 detail, framed as a surveillance baseline */}
          <p>Mood studies come mainly from poisoning and farm worker exposure, where doses are far higher than through food, and a systematic review called that evidence very limited and inconclusive, with lower risk estimates for chronic exposure than for poisoning.<Cite ids={["freire-2013"]} /> We found no good evidence that residues at dietary levels cause low mood, so reducing them is a cheap precaution, not an emergency. Chronic low level exposure is still unnecessary background noise, especially when layered on depleted iron or B12, but that is a precautionary judgement, not a measured finding.</p> {/* the dose boundary, stated once, in three sentences */}
          <h3 className="pt-2 text-lg font-semibold text-gray-900">Fine particulate air pollution</h3> {/* subheading */}
          <p>WHO&apos;s 2021 air quality guideline sets an annual mean for PM2.5 of 5 µg/m³.<Cite ids={["who-aqg-2021"]} /> India&apos;s national standard is 40 µg/m³.<Cite ids={["naaqs-2009"]} /> A combined analysis of studies found long term PM2.5 exposure associated with depression, with roughly 10% higher odds for every 10 µg/m³ rise.<Cite ids={["braithwaite-2019"]} /> The human mood data are associations and cannot prove cause.</p> {/* the three fixed reference numbers and the association caveat */}
          <p>Indian exposure is often far above those numbers. IQAir&apos;s 2025 report, which combines regulatory monitors and low cost sensors, puts India&apos;s population weighted annual average at 48.9 µg/m³, about 9.8 times the WHO guideline. Delhi&apos;s annual average was 99.6 µg/m³, roughly twenty times the guideline and two and a half times India&apos;s own standard, with monthly averages of 228.4 µg/m³ in November and 221.8 µg/m³ in December.<Cite ids={["iqair-2025"]} /> Those Indian levels are many times the 10 µg/m³ step used in the depression analysis, and this page does not scale that figure up to Delhi winter air. The statistical reasons for that choice are in the notes below.</p> {/* real Indian levels against the studied increment, without extrapolating */}
          <p>The proposed pathway has three steps. In animal and human studies, inhaled fine particles may reach the brain and switch on brain immune cells, which can then release inflammatory signals, although the mechanisms are still poorly understood.<Cite ids={["block-2009"]} /> Those signals are linked to a pattern of tiredness, social withdrawal and low mood.<Cite ids={["dantzer-2008"]} /> In a lab setting, raising inflammation briefly also made threat related brain regions respond more strongly to negative social feedback.<Cite ids={["muscatell-2016"]} /> This is why polluted air could plausibly show up as sudden pessimism or social friction on a high AQI day. No study we found tests the whole chain from city air to day to day mood, so treat it as a hypothesis. Section 4 lists ways to reduce exposure, with the evidence for each.</p> {/* block 2009 and dantzer 2008 connected, with the gap in the evidence stated */}
          <p>The useful frame is background noise. You cannot remove it, and it is unlikely to be the whole story. You can lower the parts that are cheap to lower, and you can check whether a measurable deficiency is adding to it.</p> {/* calm closing frame */}
        </div> {/* end of body text */}
          <details className="mt-6 rounded-lg bg-white px-4 py-3 text-sm text-gray-600 ring-1 ring-gray-200"> {/* collapsed notes, with space below the prose */}
            <summary className="cursor-pointer font-medium text-gray-800">Toxicology &amp; statistical notes</summary> {/* drawer title as specified */}
            <p className="mt-3 leading-relaxed">Organophosphates and carbamates inhibit acetylcholinesterase, the enzyme that ends acetylcholine signalling. Pyrethroids act on voltage-gated sodium channels in nerves. Neonicotinoids act on nicotinic acetylcholine receptors, with much lower affinity for vertebrate receptors than for insect receptors.<Cite ids={["colovic-2013", "soderlund-2012", "tomizawa-2005"]} /></p> {/* exact molecular targets, including the weaker vertebrate affinity */}
            <p className="mt-3 leading-relaxed">The depression association is an odds ratio of 1.10 per 10 µg/m³ of long term PM2.5 (95% CI 1.023 to 1.189 in the primary meta analysis). That estimate is per 10 µg/m³ and does not show how the association behaves at levels such as Delhi&apos;s winter monthly averages above 200 µg/m³. The included studies came mostly from Asia and North America, and we did not check the concentration range of each, so this page does not scale the odds ratio linearly up to Indian winter air.<Cite ids={["braithwaite-2019"]} /></p> {/* exact OR and why it is not extrapolated */}
          </details> {/* end of the toxicology and statistics drawer */}

      </section> {/* end of section 3 */}

      <section id="reset" className="scroll-mt-6 border-t border-gray-200 py-12"> {/* section 4 */}
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Section 4</p> {/* section number */}
        <h2 className="mt-2 font-serif text-3xl font-semibold text-gray-900">The low friction reset</h2> {/* section title */}
        <p className="prose-body mt-5">Four short lists. Your ticks stay on this device and are never sent anywhere.</p> {/* intro */}
        <div className="mt-6"><Checklist /></div> {/* the checklist */}
        <div className="mt-10 rounded-xl border border-gray-200 bg-white p-5"> {/* share box */}
          <h3 className="font-semibold text-gray-900">Send this to someone who keeps blaming themselves for overthinking</h3> {/* share heading */}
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
