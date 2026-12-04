// The single page of Chemical Static: hero, four sections, sources and footer.

import Cite from "@/components/Cite"; // inline citation markers
import Decoder from "@/components/Decoder"; // interactive lab report decoder
import CausalMap from "@/components/CausalMap"; // exposure to brain to feeling map
import Checklist from "@/components/Checklist"; // localStorage checklist
import ShareButtons from "@/components/ShareButtons"; // share row
import StatStrip from "@/components/StatStrip"; // three card stat strip
import { SOURCES } from "@/data/sources"; // the numbered source list

// The four lived experience cards in section 1, shown without citations.
const LIVED = [ // start of recognition cards
  { title: "Fair feedback still stings", body: "Someone offers ordinary, constructive criticism, or makes a passing remark. Logically you agree with them and know it is not personal. Yet your chest tightens, you turn unusually self conscious, and you replay those ten seconds in your head hours later." }, // card 1
  { title: "Watching yourself from the outside", body: "You want to relax in a conversation or group chat, yet half your mind stays busy monitoring how you sound, reading too much into a short reply or a pause, and worrying about how people perceive you even when you actively tell yourself not to care." }, // card 2
  { title: "Wanting friends, yet feeling guarded", body: "You genuinely want easy, comfortable friendships and to feel valued around people. Still, social plans start feeling like work, you feel oddly cut off even around people who like you, or you cancel and immediately feel worse for pulling away." }, // card 3
  { title: "Heavy and on edge with no clear crisis", body: "You slept through the night and nothing terrible happened today, yet waking up feels drained, basic tasks take too much effort, minor friction at home or work makes you snappy, and you cannot shake a quiet gloom." }, // card 4
]; // end of recognition cards

// The three bridge cards for section 1, each with its evidence label and sources.
const BRIDGE = [ // start of cards
  { title: "Caffeine and anxiety", tag: "Trial evidence", body: "At high doses (400 to 750 mg in the pooled studies), caffeine raised anxiety in healthy adults and triggered panic attacks in about half of people with panic disorder. How sensitive you are depends partly on genetic differences in how the brain responds to caffeine.", sources: ["klevebrant-2022", "lara-2010"] }, // card 1
  { title: "Low glucose and irritability", tag: "Observational", body: "Over 21 days, married adults with lower blood glucose showed more aggressive impulses toward their spouse. In a separate study of 9,142 daily reports, hunger was associated with more anger and irritability. Fast, and easy to trace to its cause.", sources: ["bushman-2014", "swami-2022"] }, // card 2
  { title: "Micronutrients and inflammation", tag: "Mixed evidence", body: "The same direction of effect, over weeks or months, with no meal or cup to blame. The evidence is mostly associations plus some trials, such as iron reducing fatigue in women with low ferritin. Slow, quiet, and easy to blame on your life.", sources: ["verdon-2003", "vaucher-2012", "osimo-2019"] }, // card 3
]; // end of cards

// The three stats shown above the decoder in section 2.
const DECODER_STATS = [ // start of stats
  { value: "79% & 86%", caption: "Indian boys and girls aged 10 to 19 with at least one of six measured micronutrient deficiencies in CNNS (only 21% of boys and 14% of girls had none).", sources: ["cnns-thematic-2019"] }, // 100 minus 21 and 100 minus 14 from the report table
  { value: "18.9% & 51.6%", caption: "Delhi boys and girls aged 15 to 19 already anaemic in NFHS 5, roughly 1 in 5 boys and 1 in 2 girls, the late stage after iron stores empty.", sources: ["nfhs5-anemia-2022", "who-iron-indicators-2012"] }, // Delhi table values plus the stage description
  { value: "18 ng/mL", caption: "A ferritin that can print as normal for a woman on published Indian lab ranges, yet sits below the 30 and 45 cutoffs used in people with anaemia.", sources: ["lal-ferritin-2024", "pharmeasy-ferritin-2026", "mast-1998", "aga-2020"] }, // lower limits of 11 and 4.63 for women against the cutoffs
]; // end of stats

// The three stats shown at the top of section 3.
const LOAD_STATS = [ // start of stats
  { value: "18.7%", caption: "Indian vegetable samples with detected pesticide residues in 2017 to 18, and 13.3% carried residues of non approved pesticides.", sources: ["mprnl-2018"] }, // MPRNL 2017 to 18
  { value: "99.6 µg/m³", caption: "Delhi's 2025 annual PM2.5, about 20 times the WHO guideline of 5 µg/m³.", sources: ["iqair-2025", "who-aqg-2021"] }, // IQAir annual against the WHO guideline
  { value: "228 µg/m³", caption: "Delhi's monthly PM2.5 average for November 2025.", sources: ["iqair-2025"] }, // IQAir November monthly
]; // end of stats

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
        <p className="mt-6 text-[17px] leading-relaxed text-gray-700">You want easy, genuine friendships and you know when feedback is fair, yet you still catch yourself reading too much into people&apos;s tone, feeling self conscious, or pulling away. Sometimes that gap is not a personality flaw. It is a biological baseline running on thin margins.</p> {/* two sentence lede on criticism and friendships; "over-reading" and the semicolon rephrased */}
        <p className="mt-4 text-sm text-gray-500">By Chinmaye Mankatalia · B.Tech Biotechnology, DTU</p> {/* minimal byline; full credentials stay in the footer */}
        <a href="#decoder" className="mt-8 inline-flex items-center rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-700">Check a lab report →</a> {/* primary call to action that scrolls to the decoder */}
        <nav className="mt-5 flex flex-wrap gap-2 text-sm"> {/* section links */}
          <a href="#baseline" className="rounded-full bg-white px-3 py-1.5 ring-1 ring-gray-200 hover:ring-teal-600">1. Baseline drift</a> {/* link 1 */}
          <a href="#decoder" className="rounded-full bg-white px-3 py-1.5 ring-1 ring-gray-200 hover:ring-teal-600">2. Check your numbers</a> {/* link 2 */}
          <a href="#load" className="rounded-full bg-white px-3 py-1.5 ring-1 ring-gray-200 hover:ring-teal-600">3. The invisible load</a> {/* link 3 */}
          <a href="#reset" className="rounded-full bg-white px-3 py-1.5 ring-1 ring-gray-200 hover:ring-teal-600">4. Reset checklist</a> {/* link 4 */}
        </nav> {/* end of section links */}
      </header> {/* end of hero */}

      <section id="baseline" className="scroll-mt-6 border-t border-gray-200 py-12"> {/* section 1 */}
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Section 1</p> {/* section number */}
        <h2 className="mt-2 font-serif text-3xl font-semibold text-gray-900">When your own reaction feels louder than your life</h2> {/* section title, does not repeat the hook */}
        <div className="prose-body mt-5"> {/* opening bridge, one short paragraph */}
          <p>Most people do not wake up thinking about blood work or air quality. They notice smaller, frustrating moments in their day that they cannot seem to logic their way out of.</p> {/* lived opening, no citations */}
        </div> {/* end of the opening bridge */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2"> {/* recognition grid: one column on phones, two by two on wider screens */}
          {LIVED.map((c) => ( /* one card each */
            <div key={c.title} className="rounded-xl border border-gray-200 bg-white p-4"> {/* white card with a hairline border */}
              <h3 className="font-semibold text-gray-900">{c.title}</h3> {/* card heading */}
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{c.body}</p> {/* uncited lived description */}
            </div> /* end of card */
          ))} {/* end of cards */}
        </div> {/* end of the recognition grid */}
        <div className="prose-body mt-8 space-y-4"> {/* willpower paradox and the skeptic paragraph */}
          <p>The most frustrating part is that you know better. Advice like &quot;just stop overthinking&quot; or &quot;stop caring what people think&quot; feels useless because the tightness fires in your body faster than your reasoning can catch it.</p> {/* the gap between knowing better and the body firing first */}
          <p>To be clear, sometimes these feelings really are about real life: tough relationships, work or college pressure, past experiences, or confidence habits that take real effort to build. Biology is never the whole story. Still, before you assume the entire struggle is a flaw in your personality, notice something you have already felt a hundred times.</p> {/* biology is not the whole story, then a turn toward everyday intuition */}
        </div> {/* end of the two paragraphs */}
        <div className="prose-body mt-8"> {/* everyday intuition lead in, just above the bridge cards */}
          <p>Drink two strong cups of coffee on an empty stomach and a completely ordinary afternoon can turn into racing thoughts and dread. Skip lunch for six hours and an innocent question from someone you love can make you irritable and snappy. Nobody treats either of those as a character flaw, because the physical trigger happened an hour ago.</p> {/* coffee and hunger as familiar, unblamed physical triggers */}
        </div> {/* end of the lead in */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3"> {/* bridge cards, after the everyday intuition lead in */}
          {BRIDGE.map((c) => ( /* one card each */
            <div key={c.title} className="rounded-xl border border-gray-200 bg-white p-4"> {/* the card */}
              <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">{c.tag}</span> {/* evidence tag */}
              <h3 className="mt-1 font-semibold text-gray-900">{c.title}</h3> {/* card title */}
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{c.body}<Cite ids={c.sources} /></p> {/* card text */}
            </div> /* end of card */
          ))} {/* end of cards */}
        </div> {/* end of bridge cards */}
        <div className="prose-body mt-10 space-y-3"> {/* biological pivot: the same drop, stretched over months */}
          <h3 className="font-serif text-2xl font-semibold text-gray-900">What happens when the drop takes months instead of an hour</h3> {/* pivot subheading */}
          <p>Coffee hits in thirty minutes and hunger hits in five hours, so you immediately know what caused the shift. Now imagine that exact same drop in nervous system margin happening slowly over months. When stored iron (ferritin) or vitamin B12 runs low, or your body carries a quiet inflammatory or environmental load, there is no single meal or cup to point at. Your tolerance for ordinary social friction shrinks quietly, day by day, until other people&apos;s words and silences carry weight you know they do not deserve. Because the change is slow, it stops feeling like a state your body is in and starts feeling like just who you are.</p> {/* slow margin loss, still no claim that biology is the whole story */}
        </div> {/* end of the pivot */}
        <div className="prose-body mt-8 space-y-3"> {/* misattribution centerpiece */}
          <h3 className="font-serif text-2xl font-semibold text-gray-900">Why your mind blames your job, your grades, or your friends</h3> {/* centerpiece subheading */}
          <p>Human stress systems evolved to handle short, visible dangers, not silent biological strain stretched across months. Your brain has no direct sense that tells you your ferritin is 18, your B12 is borderline, or your lungs have been breathing polluted air all winter. It registers only a steady signal of tension, heaviness and thin margin. Because the mind looks for a reason to explain any discomfort it feels, it pins that silent stress onto the closest visible story in your life: a friend&apos;s tone, a manager&apos;s comment, falling behind at work or in college, or the nagging thought that people do not really value you.</p> {/* literal paragraph, labelled as interpretation in the box below */}
        </div> {/* end of the centerpiece */}
        <div className="prose-body mt-8 space-y-4"> {/* scientific payoff, after the centerpiece */}
          <h3 className="font-serif text-2xl font-semibold text-gray-900">How a strained body changes how social feedback lands</h3> {/* immunology subheading */}
          <p>Immunology gives the clearest look at how physical strain can change social experience. When the immune system stays active, immune signalling molecules act on the brain and trigger what researchers call sickness behaviour, which includes tiredness, darker mood and pulling away from other people.<Cite ids={["dantzer-2008"]} /> People often describe this as waking up drained for no clear reason and wanting to cancel plans and be left alone. In controlled lab experiments, healthy adults given a brief inflammatory challenge reported feeling more cut off from other people alongside worse mood.<Cite ids={["eisenberger-2010"]} /> In a related experiment, brain regions that respond to threat reacted more strongly when participants heard negative feedback about themselves.<Cite ids={["muscatell-2016"]} /> The feedback did not get harsher; the brain&apos;s threat response got louder. One reading of this is that when ordinary feedback starts landing like a personal threat, neutral comments can feel like digs and even easy friendships can feel oddly distant.</p> {/* cited findings first, then a labelled reading of what they may mean socially */}
        </div> {/* end of the payoff */}
        <p className="mt-6 rounded-lg bg-white px-4 py-3 text-sm leading-relaxed text-gray-600 ring-1 ring-gray-200"> {/* the single caveat box, right after the immunology paragraph */}
          <span className="mr-2 inline-block text-[11px] font-semibold uppercase tracking-wider text-teal-700">Mechanism only</span> {/* evidence label */}
          The immune findings come from experiments that briefly raised inflammation in healthy adults, and whether low iron, low B12, polluted air or pesticide residues produce the same state in daily life has not been shown. The evolutionary framing above and the idea that the brain attaches silent biological strain to the nearest visible story are our interpretation, not measured results, and biology is never the only reason people feel guarded. {/* two sentences covering the challenge experiments and the misattribution framing */}
        </p> {/* end of the caveat */}
        <CausalMap /> {/* the four row causal map, after the caveat */}
        <blockquote className="mt-8 border-l-2 border-amber-400 bg-amber-50/60 px-5 py-4"> {/* callout */}
          <p className="font-serif text-xl leading-snug text-gray-900">Biology does not build friendships or decide how you respond, but a strained baseline turns ordinary social life into work. Clearing the static gives you back the bandwidth to actually be present with people.</p> {/* callout text: defense and upside, framed as clearing friction, not as creating social skill */}
          <p className="mt-2 text-xs text-gray-500">A practical framing, not a measured trial outcome. The cited studies link low glucose to aggressive impulses, hunger to irritability, and caffeine to anxiety, not friendship or social bandwidth.<Cite ids={["bushman-2014", "swami-2022", "klevebrant-2022"]} /></p> {/* one short honest caveat instead of repeating the boilerplate */}
        </blockquote> {/* end of callout */}
      </section> {/* end of section 1 */}

      <section id="decoder" className="scroll-mt-6 border-t border-gray-200 py-12"> {/* section 2 */}
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Section 2</p> {/* section number */}
        <h2 className="mt-2 font-serif text-3xl font-semibold text-gray-900">Why &lsquo;normal&rsquo; on an Indian report still misses depletion</h2> {/* section title */}
        <div className="prose-body mt-5 space-y-4"> {/* two opening paragraphs */}
          <p>At this point most people think: fair enough, but I eat home cooked food and I am not anaemic, so this is probably not me. Or they assume iron depletion is only a women&apos;s issue. National Indian data shows otherwise. In India&apos;s national nutrition survey (CNNS), only 21% of adolescent boys and 14% of girls had none of six measured micronutrient deficiencies (iron, folate, vitamin B12, vitamin D, vitamin A and zinc), and the report summarises that one in two adolescents had at least two.<Cite ids={["cnns-thematic-2019"]} /> Using the WHO floor of ferritin below 15 µg/L with inflammation adjustment, a separate analysis of the same survey found iron deficiency in 30.4% of girls and 11.5% of boys aged 10 to 19.<Cite ids={["cnns-iron-2021"]} /></p> {/* the reader's objection, then the verified CNNS figures */}
          <p>NFHS 5 found anaemia in 59.1% of girls and 31.1% of boys aged 15 to 19 nationally. In Delhi the figures were 51.6% of girls, 18.9% of boys and 49.9% of women aged 15 to 49.<Cite ids={["nfhs5-anemia-2022"]} /> Haemoglobin is a late marker, because WHO describes iron deficiency as moving from reduced stores, shown by low ferritin, to anaemia as the final and most severe stage, so a normal blood count does not show that stores are adequate.<Cite ids={["who-iron-indicators-2012"]} /> Reference ranges also vary by lab. Published Indian lab pages list lower limits of about 5 to 11 ng/mL for women and 22 to 24 for men, so a ferritin of 18 can print as normal for a woman.<Cite ids={["lal-ferritin-2024", "pharmeasy-ferritin-2026"]} /> Check the range printed on your own report.</p> {/* NFHS 5 national and Delhi values, the stage logic, and sourced lab ranges */}
        </div> {/* end of the opening paragraphs */}
        <StatStrip stats={DECODER_STATS} /> {/* three card stat strip above the decoder */}
        <h3 className="mt-12 font-serif text-2xl font-semibold text-gray-900">Decode your lab report</h3> {/* clean subheading right above the decoder */}
        <div className="prose-body mt-3 space-y-4"> {/* short decoder intro */}
          <p>Reports from labs print a reference range next to each value. That range comes from the lab and its method. It can differ from the cutoffs guidelines use to define deficiency, and guidelines sometimes differ from each other. The decoder reads your number against all of them and labels how strong the evidence is.</p> {/* the existing intro, moved under the h3 */}
        </div> {/* end of the decoder intro */}
        <div className="mt-6"><Decoder /></div> {/* the interactive decoder, shown before the label legend so it appears sooner on a phone */}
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
        <div className="prose-body mt-5 space-y-4"> {/* hook */}
          <p>You can fix your blood work and still feel drained or on edge if your daily environment keeps pushing on the same pathways. Two background exposures in India, neuroactive pesticide residues and fine particle air pollution, are worth understanding calmly, with every claim sized to the evidence.</p> {/* two sentence hook as specified */}
        </div> {/* end of the hook */}
        <StatStrip stats={LOAD_STATS} /> {/* three card stat strip matching section 2 */}
        <div className="prose-body mt-8 space-y-4"> {/* body text */}
          <h3 className="pt-2 text-lg font-semibold text-gray-900">Pesticide residues</h3> {/* subheading */}
          <p>Why do pesticides belong in a guide to your brain baseline at all? Insecticides are neuroactive by design. They are built to disrupt insect nervous systems through pathways that humans partly share.<Cite ids={["colovic-2013", "soderlund-2012"]} /></p> {/* why they are here, two to three sentences, exact molecular names stay in the notes drawer */}
          <p>India runs a national surveillance programme, Monitoring of Pesticide Residues at National Level (MPRNL). Between 2023 and 2026 it tested 70,652 fruit and vegetable samples from 23 states and union territories. 2,223 of them (3.1%) had residues above the maximum residue limits set by FSSAI.<Cite ids={["mprnl-2026"]} /></p> {/* latest MPRNL figures */}
          <p>The 2017 to 18 report is cited here as a large scale public Indian government surveillance baseline, not as a complete map of what any one household eats. It screened for organophosphates, synthetic pyrethroids, carbamates, neonicotinoids and other groups. Residues were detected in 18.7% of 12,821 vegetable samples, including brinjal, okra, tomato, cabbage, cauliflower, green chilli and capsicum; 1.9% were above the legal limit, and 13.3% carried residues of non approved pesticides. Spices exceeded the limit more often: 133 of 761 samples.<Cite ids={["mprnl-2018"]} /></p> {/* 2017 to 18 detail, framed as a surveillance baseline */}
          <p>Mood studies come mainly from poisoning and farm worker exposure, where doses are far higher than through food, and a systematic review called that evidence very limited and inconclusive, with lower risk estimates for chronic exposure than for poisoning.<Cite ids={["freire-2013"]} /> Subtle mood effects from chronic dietary mixtures have not been rigorously tested in human trials that we found, so causality at everyday food doses remains unproven rather than ruled out. Reducing surface residues is a cheap precaution, not an emergency, especially alongside depleted iron or B12.</p> {/* the owner's rephrase, with one hedge on the absence of trials */}
          <h3 className="pt-2 text-lg font-semibold text-gray-900">Fine particulate air pollution</h3> {/* subheading */}
          <p>WHO&apos;s 2021 air quality guideline sets an annual mean for PM2.5 of 5 µg/m³.<Cite ids={["who-aqg-2021"]} /> India&apos;s national standard is 40 µg/m³.<Cite ids={["naaqs-2009"]} /> A combined analysis of studies found long term PM2.5 exposure associated with depression, with roughly 10% higher odds for every 10 µg/m³ rise.<Cite ids={["braithwaite-2019"]} /> The human mood data are associations and cannot prove cause.</p> {/* the three fixed reference numbers and the association caveat */}
          <p>Indian exposure is often far above those numbers. IQAir&apos;s 2025 report, which combines regulatory monitors and low cost sensors, puts India&apos;s population weighted annual average at 48.9 µg/m³, about 9.8 times the WHO guideline. Delhi&apos;s annual average is about two and a half times India&apos;s own standard, and its December 2025 average of 221.8 µg/m³ was close to November&apos;s.<Cite ids={["iqair-2025"]} /> Those Indian levels are many times the 10 µg/m³ step used in the depression analysis, and this page does not scale that figure up to Delhi winter air. The statistical reasons for that choice are in the notes below.</p> {/* does not repeat the strip numbers; the strip carries 99.6 and 228.4 */}
          <p>The proposed pathway has three steps. In animal and human studies, inhaled fine particles may reach the brain and switch on brain immune cells, which can then release inflammatory signals, although the mechanisms are still poorly understood.<Cite ids={["block-2009"]} /> Those signals are linked to a pattern of tiredness, pulling away from people and a heavy mood.<Cite ids={["dantzer-2008"]} /> In a lab setting, raising inflammation briefly also made threat related brain regions respond more strongly to negative social feedback.<Cite ids={["muscatell-2016"]} /> This is why polluted air could plausibly show up as waking up strangely gloomy, snapping at people you care about, or wanting to cancel plans and shut everyone out on a bad AQI day. No study we found tests the whole chain from city air to day to day mood, so treat it as a hypothesis. Section 4 lists ways to reduce exposure, with the evidence for each.</p> {/* block 2009 and dantzer 2008 connected, with the gap in the evidence stated */}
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
        <p className="prose-body mt-5">Do not try to fix everything in one week. Treat this like a 60 day experiment: check the measurable blood markers first, cut the easiest daily noise, and see whether your own head gets quieter. Your ticks stay on this device only.</p> {/* intro as specified */}
        <div className="mt-6"><Checklist /></div> {/* the checklist */}
        <p className="mt-12 font-serif text-xl leading-snug text-gray-900">You are not broken, and you are not weak for feeling things strongly. Before you spend another year trying to talk yourself out of replaying conversations or feeling guarded around people, rule out the quiet biology underneath it. Check the baseline first.</p> {/* editorial closing note above the share box */}
        <div className="mt-8 rounded-xl border border-gray-200 bg-white p-5"> {/* share box */}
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
