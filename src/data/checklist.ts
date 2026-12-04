// Items for the Low Friction Reset checklist, each with the sources that justify it.

// The shape of one checklist item.
export interface ChecklistItem { // one tickable item
  id: string; // stable key saved in localStorage
  label: string; // the short action the reader ticks
  detail: string; // one or two sentences of sourced context
  sources: string[]; // ids from sources.ts
} // end of the ChecklistItem shape

// The shape of one checklist group.
export interface ChecklistGroup { // a titled group of items
  id: string; // stable key for the group
  title: string; // group heading
  intro: string; // one line under the heading
  items: ChecklistItem[]; // the items in this group
  note?: { text: string; sources: string[] }; // an optional honest caveat shown under the group
  notes?: { text: string; sources: string[] }[]; // optional longer trial and guideline detail, shown in a collapsed drawer
} // end of the ChecklistGroup shape

// All four groups in order; ids never change so saved ticks keep mapping.
export const CHECKLIST: ChecklistGroup[] = [ // start of the groups
  { // group 1 starts
    id: "panel", // key for the test panel
    title: "1. Baseline panel to discuss with your doctor", // heading
    intro: "Tests to ask about. Your doctor decides which are indicated for you.", // framing line
    items: [ // panel items
      { id: "cbc", label: "CBC (complete blood count)", detail: "Shows haemoglobin. Anaemia is commonly defined as haemoglobin below 13 g/dL in men and below 12 g/dL in nonpregnant women.", sources: ["aga-2020"] }, // CBC
      { id: "ferritin", label: "Serum ferritin", detail: "WHO's recommended marker of iron stores in otherwise healthy people.", sources: ["who-ferritin-2020"] }, // ferritin
      { id: "tsat", label: "Transferrin saturation", detail: "WHO says ferritin alone should not be used to judge iron overload, and the AGA lists transferrin saturation as a companion test when inflammation may distort ferritin.", sources: ["who-ferritin-2020", "aga-2020"] }, // TSAT
      { id: "crp", label: "CRP or hs CRP", detail: "WHO recommends measuring an inflammation marker such as CRP alongside ferritin, because inflammation raises ferritin and can hide low iron.", sources: ["who-ferritin-2020"] }, // CRP
      { id: "b12", label: "Vitamin B12 (plus MMA if the result is in the grey zone)", detail: "NICE suggests MMA as a follow up test when total B12 is indeterminate and symptoms are present.", sources: ["nice-ng239"] }, // B12
      { id: "vitd", label: "Vitamin D, 25(OH)D", detail: "Ask whether you have a reason to test. The 2024 Endocrine Society guideline advises against routine testing in healthy adults without an established indication.", sources: ["endo-2024"] }, // vitamin D
      { id: "tsh", label: "TSH (thyroid)", detail: "NICE advises considering thyroid tests for adults with depression or unexplained anxiety, starting with TSH alone in most adults.", sources: ["nice-ng145"] }, // TSH
    ], // end of panel items
  }, // group 1 ends
  { // group 2 starts
    id: "kitchen", // key for kitchen habits
    title: "2. Kitchen habits", // heading
    intro: "Small, cheap steps that reduce residues. None of them remove everything.", // framing line
    items: [ // kitchen items
      { id: "wash", label: "Wash, soak or peel produce before eating", detail: "Washing and soaking give partial reduction, while peeling and blanching remove more. A baking soda solution (1 gram per 100 mL of water) removed surface residues on apples within 15 minutes, but not residue that had moved into the peel.", sources: ["chung-2018", "yang-2017"] }, // washing
      { id: "rice", label: "Cook rice in excess water and drain it", detail: "Cooking rice in a 12 to 1 water ratio removed about 57% of inorganic arsenic in one study. A parboil then absorb method removed 54% from brown rice and 73% from white rice.", sources: ["carey-2015", "menon-2021"] }, // rice
    ], // end of kitchen items
    note: { text: "Legumes: we did not find studies showing that discarding legume cooking water lowers pesticide or arsenic exposure, so that step is left out.", sources: [] }, // honest note on the dropped legume claim
  }, // group 2 ends
  { // air group starts
    id: "air", // key for the new air exposure group
    title: "3. Air exposure", // heading
    intro: "Ways to lower fine particle exposure. The evidence differs for each step, and the notes say how.", // framing line
    items: [ // air items
      { id: "aqi", label: "Check the local AQI before long time outdoors or exercise", detail: "India's index bands PM2.5 from Good (0 to 30 µg/m³) to Severe (above 250 µg/m³), and its national advice is to avoid outdoor exertion when possible at Poor (201 to 300). WHO Europe also advises checking local air quality before outdoor plans.", sources: ["cpcb-aqi", "ncdc-asha-2024", "who-europe-2024"] }, // AQI check
      { id: "respirator", label: "Use a well fitting N95 or FFP2 respirator on high AQI commutes", detail: "India's national advice is a close fitted N95 or N99 mask outdoors at Very Poor AQI or worse. WHO does not recommend respirators for the general public, and the study notes below explain the disagreement.", sources: ["ncdc-asha-2024", "who-personal-qa"] }, // respirator with the disagreement stated
      { id: "windows", label: "Keep windows and doors closed in high AQI hours and limit visible air leaks", detail: "WHO Europe advises that staying indoors in high pollution episodes works best with closed windows and a building with little air leakage. We found no study of specific sealing methods such as tape or draught strips.", sources: ["who-europe-2024"] }, // windows and leaks
      { id: "smoke", label: "Avoid indoor smoke, including incense, candles and tobacco, especially on high AQI days", detail: "India's national advice lists indoor burning, candles and tobacco smoking as extra pollution sources to avoid at Very Poor AQI or worse. In a California house experiment, incense released organic fine particles at 7 to 31 mg per gram burned.", sources: ["ncdc-asha-2024", "ofodile-2024"] }, // indoor smoke and incense
      { id: "hepa", label: "Run a HEPA air purifier in the bedroom", detail: "WHO Europe names HEPA portable air cleaners as the preferred option and advises placing them in the bedroom or main living area. A systematic review of portable purifiers found PM2.5 reductions of 22.6 to 92.0%, but limited and inconsistent health evidence.", sources: ["who-europe-2024", "cheek-2021"] }, // HEPA purifier
    ], // end of air items
    note: { text: "The studies cited in this group measure particle levels, blood pressure and inflammatory markers. We did not find a trial showing that these steps improve mood.", sources: [] }, // honest limit of the evidence
    notes: [ // longer detail moved out of the visible items into a collapsed drawer
      { text: "India's national advice is a close fitted N95 or N99 mask outdoors at Very Poor AQI or worse. WHO does not recommend respirators as a general public measure because evidence of real world effectiveness is limited, and says they work only if approved, fitted, worn continuously and replaced.", sources: ["ncdc-asha-2024", "who-personal-qa"] }, // the respirator disagreement between India and WHO
      { text: "In one controlled trial in Beijing, 98 patients with coronary heart disease who wore a highly efficient face mask on a walk had lower blood pressure and higher heart rate variability. That trial did not measure mood.", sources: ["langrish-2012"] }, // Beijing mask trial
      { text: "WHO Europe reports that HEPA portable air cleaners reduced indoor PM2.5 to 40 to 72% of baseline. The systematic review in the item above covers a wider range of purifiers and settings.", sources: ["who-europe-2024", "cheek-2021"] }, // purifier reductions
      { text: "In a controlled trial where each student tested both a real purifier and a dummy purifier, true purifiers in Shanghai cut PM2.5 by 57% and lowered several inflammatory markers over 48 hours in 35 healthy students.", sources: ["chen-2015"] }, // Shanghai crossover trial
    ], // end of the drawer notes
  }, // air group ends
  { // audit group starts
    id: "audit", // key for the 60 day audit
    title: "4. The 60 day audit", // heading, number moved from 3 to 4, id unchanged
    intro: "Change one thing, then measure. Sixty days is a practical review window, not a clinically validated period.", // framing line
    items: [ // audit items
      { id: "one", label: "Fix one verified deficiency first, with your doctor", detail: "Treating one confirmed problem at a time makes it easier to tell what helped.", sources: [] }, // one change at a time
      { id: "baseline", label: "Rate today (1 to 10 each): replaying conversations in your head, getting stung by small remarks, daily energy, and feeling relaxed around people", detail: "Write it down now, before treatment starts, so you compare against a record instead of memory.", sources: [] }, // baseline rating, id unchanged
      { id: "recheck", label: "Recheck the blood marker when your doctor advises", detail: "In one iron trial, investigators suggested checking blood markers after six weeks of treatment; fatigue improved over 12 weeks.", sources: ["vaucher-2012"] }, // retest timing
      { id: "rerate", label: "At day 60, rate the same four things again and compare", detail: "If the number changed and the feeling did not, that is useful information for your doctor too.", sources: [] }, // reassess, id unchanged; four items to match the baseline list
    ], // end of audit items
  }, // audit group ends
]; // end of the groups
