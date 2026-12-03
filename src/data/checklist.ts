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
} // end of the ChecklistGroup shape

// All three groups in order.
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
      { id: "wash", label: "Wash, soak or peel produce before eating", detail: "A review of household methods found washing and soaking give partial reduction, while peeling and blanching remove more. In a lab study on apples, a baking soda solution (10 mg/mL, which is 1 gram per 100 mL of water) removed surface residues of two pesticides within 15 minutes but could not remove residue that had moved into the peel.", sources: ["chung-2018", "yang-2017"] }, // washing
      { id: "rice", label: "Cook rice in excess water and drain it", detail: "Cooking rice in a 12 to 1 water ratio removed about 57% of inorganic arsenic in one study. A parboil then absorb method removed 54% from brown rice and 73% from white rice, while keeping more minerals than cooking in excess water.", sources: ["carey-2015", "menon-2021"] }, // rice
    ], // end of kitchen items
    note: { text: "Legumes: we did not find studies showing that discarding legume cooking water lowers pesticide or arsenic exposure, so that step is left out.", sources: [] }, // honest note on the dropped legume claim
  }, // group 2 ends
  { // group 3 starts
    id: "audit", // key for the 60 day audit
    title: "3. The 60 day audit", // heading
    intro: "Change one thing, then measure. Sixty days is a practical review window, not a clinically validated period.", // framing line
    items: [ // audit items
      { id: "one", label: "Fix one verified deficiency first, with your doctor", detail: "Treating one confirmed problem at a time makes it easier to tell what helped.", sources: [] }, // one change at a time
      { id: "baseline", label: "Rate today: rumination, reactivity, energy (1 to 10 each)", detail: "Write it down now, before treatment starts, so you compare against a record instead of memory.", sources: [] }, // baseline rating
      { id: "recheck", label: "Recheck the blood marker when your doctor advises", detail: "In one iron trial, investigators suggested checking blood markers after six weeks of treatment; fatigue improved over 12 weeks.", sources: ["vaucher-2012"] }, // retest timing
      { id: "rerate", label: "At day 60, rate the same three things again and compare", detail: "If the number changed and the feeling did not, that is useful information for your doctor too.", sources: [] }, // reassess
    ], // end of audit items
  }, // group 3 ends
]; // end of the groups
