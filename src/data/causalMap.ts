// The "How biology becomes thought" map: four exposures, what each does in the brain, how it can feel, and how strong the evidence is.

// The shape of one row in the map.
export interface CausalRow { // one exposure
  id: string; // stable key for the row
  name: string; // the exposure name shown as the row heading
  marker: string; // the lab value or exposure measure the reader can look at
  brain: string; // plain English account of what it does in the brain, visible on first read
  brainSources: string[]; // ids from sources.ts that support the brain column
  lived?: string; // how people often describe it in everyday words, with no citation because the studies did not measure these words
  feel: string; // what the cited studies actually measured, never worded as a cause
  feelSources: string[]; // ids from sources.ts that support the feeling column
  technical?: string; // exact biochemical and statistical names, shown in a collapsed drawer
  technicalSources?: string[]; // ids from sources.ts that support the drawer
  evidence: string; // the honest evidence tag
  strength: "firm" | "mixed" | "weak"; // controls the tag colour only, not any claim
} // end of the CausalRow shape

// The four rows in the order they appear.
export const CAUSAL_ROWS: CausalRow[] = [ // start of rows
  { // iron row starts
    id: "iron", // stable key
    name: "Iron", // row heading
    marker: "Ferritin", // lab marker
    brain: "Iron is needed by the enzymes that make dopamine and serotonin, the brain chemicals tied to mood and drive, and it helps make the protective insulation around nerves.", // plain English; "needed by" matches cofactor language in kim-2014, not "building block"
    brainSources: ["kim-2014"], // mechanism review
    lived: "People often describe waking up drained after a full night of sleep, struggling to start basic tasks, or taking small remarks harder than usual.", // everyday words, uncited because these exact words were not the trial outcomes
    feel: "In two trials, iron reduced fatigue in women with low ferritin and no anaemia. In a cohort study, adults with iron deficiency anaemia had a higher later risk of anxiety and depression diagnoses.", // measured findings only; two trials and one cohort
    feelSources: ["verdon-2003", "vaucher-2012", "lee-2020"], // two trials and one cohort
    technical: "Iron is a cofactor for tyrosine hydroxylase and tryptophan hydroxylase, the enzymes that synthesise dopamine and serotonin. Iron is also needed for brain myelination, and poor myelination has been described when iron is deficient in early development.", // exact terms from kim-2014
    technicalSources: ["kim-2014"], // same mechanism review
    evidence: "Cohort + trial + mechanism", // evidence tag as specified
    strength: "firm", // best supported of the four
  }, // iron row ends
  { // B12 row starts
    id: "b12", // stable key
    name: "Vitamin B12", // row heading
    marker: "Serum B12", // lab marker
    brain: "B12 keeps the insulation around nerves intact and supports basic cell chemistry needed for normal brain and nerve function.", // plain English takeaway from ods-b12; no neurotransmitter synthesis claim
    brainSources: ["ods-b12"], // NIH fact sheet
    lived: "People often describe a heavy background gloom or dread with no obvious trigger, brain fog, or feeling jittery and on edge.", // everyday words, uncited; NICE does not list dread or jittery
    feel: "NICE says B12 deficiency can be associated with depression, anxiety or psychosis, and lists difficulty concentrating or short term memory loss, sometimes described as brain fog, among its common symptoms. NICE adds that these symptoms are often not exclusive to B12 deficiency.", // only what NICE NG239 lists; dread and jittery are not attributed to NICE
    feelSources: ["nice-ng239"], // NICE guideline
    technical: "B12 is required for the development, myelination and function of the central nervous system. It is a cofactor for methionine synthase, which supports the methyl donor S-adenosylmethionine that cells use for DNA, RNA, proteins and lipids.", // exact ods-b12 terms
    technicalSources: ["ods-b12"], // NIH fact sheet
    evidence: "Guideline recognised link", // evidence tag as specified
    strength: "firm", // a guideline recognises it
  }, // B12 row ends
  { // PM2.5 row starts
    id: "pm25", // stable key
    name: "Fine particles (PM2.5)", // row heading
    marker: "Local AQI and annual PM2.5", // exposure measure
    brain: "In animal and human studies, inhaled fine particles may reach the brain and switch on brain immune cells, which can then release inflammatory signals that research links to tiredness, a heavy mood and pulling away from people.", // hedged; "may" and "in animal and human studies" because block-2009 is mechanism work
    brainSources: ["block-2009", "dantzer-2008"], // two mechanism reviews
    lived: "People often describe feeling strangely hopeless or drained on bad air days, wanting to cancel plans and pull away from people, or small conversations feeling like work.", // everyday words, uncited; the meta analysis measured depression, not these experiences
    feel: "A combined analysis of studies found roughly 10% higher odds of depression for every 10 µg/m³ rise in long term PM2.5. The studies are observational, so this is an association, not proof of cause.", // OR 1.10 translated; still labelled an association
    feelSources: ["braithwaite-2019"], // meta analysis
    technical: "Reviews describe fine particles reaching the brain and activating microglia, the resident immune cells, which can become a chronic source of pro-inflammatory cytokines. Those signals produce sickness behaviour, a cluster that includes tiredness, a heavy mood and pulling away from people. The depression association is an odds ratio of 1.10 per 10 µg/m³ (95% CI 1.023 to 1.189 in the primary meta analysis).", // exact names and the OR figure
    technicalSources: ["block-2009", "dantzer-2008", "braithwaite-2019"], // mechanism plus the meta analysis
    evidence: "Meta analysis association + mechanism", // evidence tag as specified
    strength: "mixed", // association plus mechanism, no proof of cause
  }, // PM2.5 row ends
  { // pesticide row starts
    id: "pesticides", // stable key
    name: "Pesticide residues", // row heading
    marker: "Food residues (MPRNL data)", // exposure measure
    brain: "Common Indian insecticides are designed to disrupt insect nervous systems, and some act on pathways humans share. They can block the switches that turn nerve signals off, or force nerve channels to misfire.", // plain English; neonicotinoid vertebrate caveat stays in the drawer
    brainSources: ["colovic-2013", "soderlund-2012", "tomizawa-2005"], // three mechanism reviews
    feel: "At poisoning level and occupational exposure, studies look at depression and other psychiatric outcomes. Subtle mood effects at everyday dietary levels have not been rigorously tested in human trials that we found, so the link remains unproven rather than ruled out.", // honest dose boundary, with the owner's unproven rather than ruled out line
    feelSources: ["freire-2013"], // systematic review
    technical: "Organophosphates and carbamates inhibit acetylcholinesterase, the enzyme that ends acetylcholine signalling. Pyrethroids alter voltage-gated sodium channels in nerves. Neonicotinoids act on nicotinic acetylcholine receptors, with much lower affinity for vertebrate receptors than for insect receptors.", // exact targets, including the weaker vertebrate affinity
    technicalSources: ["colovic-2013", "soderlund-2012", "tomizawa-2005"], // three mechanism reviews
    evidence: "Toxicology mechanism; dietary link unproven", // shortened so the tag fits the desktop column
    strength: "weak", // mechanism only at dietary dose
  }, // pesticide row ends
]; // end of rows
