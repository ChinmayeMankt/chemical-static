// This is the single audit file for every number the decoder uses.
// Each band carries the source ids it rests on plus one direct source URL, so a reviewer can check it quickly.

// Which sex the reader selects; WHO sets different upper ferritin cutoffs by sex and menstrual status.
export type Sex = "female" | "male"; // the two options in the toggle

// The colour state a band shows: teal for adequate, amber for grey or low, slate for high. No red alarms.
export type BandState = "low" | "grey" | "adequate" | "high"; // visual state of a result

// How strong the evidence behind a band is, shown as a small label next to the result.
export type EvidenceLevel = "Guideline cutoff" | "Trial evidence" | "Guidelines disagree" | "No outcome evidence" | "Mechanism only"; // honesty labels

// One interpretation band for a marker.
export interface Band { // a range of values with its meaning
  min: number; // lower edge, included in the band
  max: number | null; // upper edge, excluded from the band; null means no upper edge
  sex?: Sex; // set only when the band applies to one sex
  label: string; // short name of the band shown as a heading
  state: BandState; // colour state for the result card
  evidence: EvidenceLevel; // honesty label for the evidence behind this band
  meaning: string; // plain English explanation of what the number means
  ask: string[]; // questions to take to a doctor for this band
  sources: string[]; // ids from sources.ts that support this band
  sourceUrl: string; // the main source link for quick auditing
} // end of the Band shape

// One alternative unit a lab might print, with its conversion to the primary unit.
export interface UnitOption { // a unit the reader can pick
  unit: string; // unit text as it appears on reports
  toPrimary: number; // multiply a value in this unit by this to get the primary unit
  sourceUrl: string; // where the conversion factor comes from
} // end of the UnitOption shape

// One marker the decoder can read.
export interface Marker { // a lab test such as ferritin
  id: "ferritin" | "b12" | "vitd"; // stable key
  name: string; // display name
  reportName: string; // how it is usually written on Indian reports
  primaryUnit: string; // the unit every band is written in
  units: UnitOption[]; // all units the reader can choose, primary first
  sliderMax: number; // top of the slider in the primary unit
  step: number; // slider step size
  context: string; // one paragraph of sourced background shown under the marker
  contextSources: string[]; // source ids for the background paragraph
  bands: Band[]; // all bands, in ascending order
} // end of the Marker shape

// The three markers in this first version.
export const MARKERS: Marker[] = [ // start of marker list
  { // ferritin starts here
    id: "ferritin", // key for ferritin
    name: "Ferritin", // display name
    reportName: "Serum Ferritin", // common report label
    primaryUnit: "ng/mL", // bands are in ng/mL
    units: [ // ferritin unit options
      { unit: "ng/mL", toPrimary: 1, sourceUrl: "https://www.ncbi.nlm.nih.gov/books/NBK569876/" }, // primary unit
      { unit: "µg/L", toPrimary: 1, sourceUrl: "https://www.ncbi.nlm.nih.gov/books/NBK569876/" }, // µg/L equals ng/mL numerically; WHO reports in µg/L
    ], // end of ferritin units
    sliderMax: 600, // slider covers 0 to 600
    step: 1, // whole numbers
    context: "Ferritin reflects stored iron, but it is also an acute phase protein that rises with infection and inflammation, so a single value can hide a deficiency. In a Taiwanese cohort, adults with iron deficiency anaemia had a higher adjusted risk of later psychiatric diagnoses, including anxiety and depression (adjusted hazard ratio 1.52); this is an association, not proof of cause. A pooled analysis of trials found iron reduced self reported fatigue in iron deficient adults without anaemia. Iron is needed for monoamine neurotransmitter metabolism; that link to mood is a mechanism described in reviews, not a proven clinical outcome. In 62 anaemic patients, a ferritin cutoff of 30 µg/L had 92% sensitivity and 98% specificity for iron deficiency; the reference standard was a bone marrow aspirate or a documented response to iron therapy, not bone marrow testing alone.", // sourced background, with exact clinical terms for the drawer
    contextSources: ["who-ferritin-2020", "lee-2020", "houston-2018", "kim-2014", "mast-1998"], // background sources, including the Mast accuracy study
    bands: [ // ferritin bands
      { min: 0, max: 15, label: "Depleted stores", state: "low", evidence: "Guideline cutoff", meaning: "WHO defines ferritin below 15 as iron deficiency in apparently healthy adults. Stores are depleted even if haemoglobin is still normal.", ask: ["My ferritin is below the WHO cutoff of 15. What is the likely cause of the iron loss or low intake?", "Should I have a CBC and transferrin saturation to check whether I am also anaemic?", "What form and dose of iron do you suggest, and when should we recheck?"], sources: ["who-ferritin-2020"], sourceUrl: "https://www.ncbi.nlm.nih.gov/books/NBK569876/" }, // below 15
      { min: 15, max: 30, label: "Low stores, may print as normal", state: "low", evidence: "Guideline cutoff", meaning: "Depending on the reference range printed on your report, this may not be flagged. In anaemic patients, a ferritin cutoff of 30 correctly identified over 9 in 10 true deficiencies, judged against bone marrow testing or a documented response to iron, with very few false alarms, and the AGA recommends a cutoff of 45 rather than 15 when anaemia is present.", ask: ["My ferritin is under 30. Could this be iron deficiency even though the lab range calls it normal?", "Would a CBC, transferrin saturation and CRP help clarify this?"], sources: ["mast-1998", "aga-2020"], sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/9550557/" }, // 15 to 30
      { min: 30, max: 50, label: "Grey zone", state: "grey", evidence: "Trial evidence", meaning: "The AGA uses below 45 to diagnose iron deficiency in people with anaemia. Two randomised trials in women without anaemia who had unexplained fatigue found iron reduced fatigue, with the benefit seen at ferritin of 50 or below. Those trials studied women, so evidence for men in this zone is thinner. If CRP is raised, WHO says ferritin below 70 may still indicate iron deficiency.", ask: ["I have fatigue and a ferritin under 50. Is a trial of iron reasonable for me?", "Can we check CRP to make sure inflammation is not masking low iron?"], sources: ["aga-2020", "verdon-2003", "vaucher-2012", "who-ferritin-2020"], sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/22777991/" }, // 30 to 50
      { min: 50, max: 100, label: "Adequate for most adults", state: "adequate", evidence: "No outcome evidence", meaning: "Iron deficiency becomes a less likely explanation for fatigue here, unless inflammation is present (WHO uses below 70 when it is). No guideline defines an ideal ferritin, so this is described as adequate rather than optimal.", ask: ["If my symptoms continue with adequate ferritin, what else should we look at, such as thyroid, B12 or sleep?"], sources: ["who-ferritin-2020", "verdon-2003"], sourceUrl: "https://www.ncbi.nlm.nih.gov/books/NBK569876/" }, // 50 to 100
      { min: 100, max: 150, sex: "female", label: "Within expected range", state: "adequate", evidence: "Guideline cutoff", meaning: "Below the WHO screening cutoff for possible iron overload in menstruating women (150). For women who no longer menstruate, WHO uses 200.", ask: ["Is there anything in my history that changes how we read this ferritin?"], sources: ["who-ferritin-2020"], sourceUrl: "https://www.ncbi.nlm.nih.gov/books/NBK569876/" }, // female 100 to 150
      { min: 100, max: 200, sex: "male", label: "Within expected range", state: "adequate", evidence: "Guideline cutoff", meaning: "Below the WHO screening cutoff for possible iron overload in men (200).", ask: ["Is there anything in my history that changes how we read this ferritin?"], sources: ["who-ferritin-2020"], sourceUrl: "https://www.ncbi.nlm.nih.gov/books/NBK569876/" }, // male 100 to 200
      { min: 150, max: 500, sex: "female", label: "Above WHO screening cutoff", state: "high", evidence: "Guideline cutoff", meaning: "WHO says ferritin above 150 in otherwise healthy menstruating women may indicate risk of iron overload, but ferritin is also a protein that rises during infection or inflammation. WHO says ferritin alone should not be used to diagnose overload.", ask: ["Could inflammation or infection explain this ferritin? Can we check CRP?", "Should we measure transferrin saturation to look at iron overload?"], sources: ["who-ferritin-2020", "aga-2020"], sourceUrl: "https://www.ncbi.nlm.nih.gov/books/NBK569876/" }, // female above 150
      { min: 200, max: 500, sex: "male", label: "Above WHO screening cutoff", state: "high", evidence: "Guideline cutoff", meaning: "WHO says ferritin above 200 in otherwise healthy men may indicate risk of iron overload, but ferritin is also a protein that rises during infection or inflammation. WHO says ferritin alone should not be used to diagnose overload.", ask: ["Could inflammation or infection explain this ferritin? Can we check CRP?", "Should we measure transferrin saturation to look at iron overload?"], sources: ["who-ferritin-2020", "aga-2020"], sourceUrl: "https://www.ncbi.nlm.nih.gov/books/NBK569876/" }, // male above 200
      { min: 500, max: null, label: "Needs clinical evaluation", state: "high", evidence: "Guideline cutoff", meaning: "WHO says ferritin above 500 in adults who are unwell may indicate iron overload or other disease, and needs clinical and laboratory evaluation to find the cause.", ask: ["What is the most likely cause of a ferritin this high, and what tests come next?"], sources: ["who-ferritin-2020"], sourceUrl: "https://www.ncbi.nlm.nih.gov/books/NBK569876/" }, // above 500
    ], // end of ferritin bands
  }, // ferritin ends here
  { // vitamin B12 starts here
    id: "b12", // key for B12
    name: "Vitamin B12", // display name
    reportName: "Vitamin B12 (Cyanocobalamin)", // common report label
    primaryUnit: "pg/mL", // bands are in pg/mL, which equals ng/L
    units: [ // B12 unit options
      { unit: "pg/mL", toPrimary: 1, sourceUrl: "https://www.nice.org.uk/guidance/ng239/chapter/Recommendations" }, // primary unit
      { unit: "ng/L", toPrimary: 1, sourceUrl: "https://www.nice.org.uk/guidance/ng239/chapter/Recommendations" }, // ng/L equals pg/mL numerically
      { unit: "pmol/L", toPrimary: 1.353, sourceUrl: "https://www.nice.org.uk/guidance/ng239/chapter/Recommendations" }, // NICE pairs 180 ng/L with 133 pmol/L, a factor of about 1.353
    ], // end of B12 units
    sliderMax: 1500, // slider covers 0 to 1500
    step: 1, // whole numbers
    context: "NICE advises clinicians to be aware that B12 deficiency can be associated with symptoms of depression, anxiety or psychosis, and that deficiency should not be ruled out just because there is no anaemia. People who follow vegetarian diets, and people taking metformin or acid reducing medicines, are at higher risk. Serum B12 is an imperfect test, so grey zone or indeterminate results are followed up with methylmalonic acid (MMA) or homocysteine. Autoimmune gastritis is one cause of poor absorption.", // sourced background, keeping the exact clinical terms for the drawer
    contextSources: ["nice-ng239", "ods-b12"], // background sources
    bands: [ // B12 bands
      { min: 0, max: 180, label: "Consistent with deficiency", state: "low", evidence: "Guideline cutoff", meaning: "NICE treats total B12 below 180 ng/L (pg/mL) as confirmed deficiency. NIH ODS notes most labs call values below 200 or 250 subnormal.", ask: ["My B12 is below 180. What is the likely cause, diet or absorption?", "Should I be tested for an autoimmune stomach condition that blocks B12 absorption (autoimmune gastritis), and do I need tablets or injections?"], sources: ["nice-ng239", "ods-b12"], sourceUrl: "https://www.nice.org.uk/guidance/ng239/chapter/Recommendations" }, // below 180
      { min: 180, max: 350, label: "Borderline (indeterminate) grey zone", state: "grey", evidence: "Guideline cutoff", meaning: "NICE calls 180 to 350 borderline (indeterminate): possible deficiency, even if the lab range prints it as normal. NICE suggests considering an MMA test if you have symptoms. NIH ODS says MMA above 0.271 µmol/L suggests deficiency, and homocysteine above 15 µmol/L also suggests it, though homocysteine rises with low folate and reduced kidney function too.", ask: ["My B12 is in the NICE borderline (indeterminate) range. Can we check methylmalonic acid (MMA) or homocysteine?", "Given my diet and medicines, should we consider B12 replacement while we wait?"], sources: ["nice-ng239", "ods-b12"], sourceUrl: "https://www.nice.org.uk/guidance/ng239/chapter/Recommendations" }, // 180 to 350
      { min: 350, max: 400, label: "Deficiency unlikely", state: "adequate", evidence: "Guidelines disagree", meaning: "NICE says above 350 suggests deficiency is unlikely. NIH ODS cites experts who check MMA up to 399 pg/mL, so if symptoms point to B12, an MMA test can still settle it.", ask: ["My symptoms fit B12 deficiency. Is an MMA test still worth doing at this level?"], sources: ["nice-ng239", "ods-b12"], sourceUrl: "https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/" }, // 350 to 400
      { min: 400, max: null, label: "Above the common grey zones", state: "adequate", evidence: "No outcome evidence", meaning: "This is above both the NICE and NIH ODS grey zones. Some clinicians aim for 500 to 900 pg/mL, but no guideline we found defines an optimal B12 range, and we found no trial linking that range to better mood or energy.", ask: ["If I take B12 supplements, should we recheck, and how do supplements affect this reading?"], sources: ["nice-ng239", "ods-b12"], sourceUrl: "https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/" }, // 400 and above
    ], // end of B12 bands
  }, // B12 ends here
  { // vitamin D starts here
    id: "vitd", // key for vitamin D
    name: "Vitamin D, 25(OH)D", // display name
    reportName: "25 Hydroxy Vitamin D, Total", // common report label
    primaryUnit: "ng/mL", // bands are in ng/mL
    units: [ // vitamin D unit options
      { unit: "ng/mL", toPrimary: 1, sourceUrl: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/" }, // primary unit
      { unit: "nmol/L", toPrimary: 0.4, sourceUrl: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/" }, // ODS: 1 nmol/L = 0.4 ng/mL
    ], // end of vitamin D units
    sliderMax: 150, // slider covers 0 to 150
    step: 1, // whole numbers
    context: "Guidelines disagree on vitamin D more than on any other marker here. The US National Academies (IOM) set 20 ng/mL as sufficient for most people; the 2011 Endocrine Society guideline set 30, with a preferred range of 40 to 60; the 2024 Endocrine Society guideline replaced it, found no clear evidence for an optimal level, and advises against routine testing in healthy adults. The IOM, as summarised by NIH ODS, links values below 12 ng/mL with deficiency, which can cause osteomalacia in adults. Low vitamin D is associated with depression in observational studies, but trials have not shown that supplements prevent or treat depressive symptoms.", // sourced background, keeping osteomalacia in the drawer
    contextSources: ["ods-vitd", "endo-2011", "endo-2024", "holick-2024"], // background sources
    bands: [ // vitamin D bands
      { min: 0, max: 12, label: "Deficient", state: "low", evidence: "Guideline cutoff", meaning: "The IOM, as summarised by NIH ODS, links values below 12 ng/mL (30 nmol/L) with deficiency, which can cause softening of the bones (osteomalacia) in adults.", ask: ["My vitamin D is below 12. What dose do you advise, and should we check calcium and bone health?"], sources: ["ods-vitd"], sourceUrl: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/" }, // below 12
      { min: 12, max: 20, label: "Inadequate", state: "low", evidence: "Guideline cutoff", meaning: "IOM considers 12 to 20 inadequate for bone and overall health. The 2011 Endocrine Society guideline called anything below 20 deficient.", ask: ["Should I supplement, and at what dose, to bring this above 20?"], sources: ["ods-vitd", "endo-2011"], sourceUrl: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/" }, // 12 to 20
      { min: 20, max: 30, label: "Guidelines disagree", state: "grey", evidence: "Guidelines disagree", meaning: "IOM calls 20 and above sufficient for most people. The 2011 Endocrine Society guideline called 21 to 29 insufficient. The 2024 Endocrine Society guideline does not define a target. Reasonable doctors read this zone differently.", ask: ["Which threshold do you use for vitamin D, 20 or 30, and why for someone like me?"], sources: ["ods-vitd", "endo-2011", "endo-2024"], sourceUrl: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/" }, // 20 to 30
      { min: 30, max: 40, label: "Sufficient by both older guidelines", state: "adequate", evidence: "Guideline cutoff", meaning: "Sufficient by both the IOM threshold (20) and the 2011 Endocrine Society threshold (30).", ask: ["Do I need to keep supplementing at this level, or can I stop?"], sources: ["ods-vitd", "endo-2011"], sourceUrl: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/" }, // 30 to 40
      { min: 40, max: 50, label: "Sufficient, within the 2011 preferred range", state: "adequate", evidence: "Guidelines disagree", meaning: "The 2011 Endocrine Society guideline named 40 to 60 as a preferred range. Its 2024 replacement does not endorse a target, and IOM considers 20 sufficient for most people.", ask: ["Is there any reason for me to aim higher than this?"], sources: ["endo-2011", "endo-2024", "holick-2024"], sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/38828931/" }, // 40 to 50
      { min: 50, max: 60, label: "Upper edge", state: "grey", evidence: "Guidelines disagree", meaning: "Still inside the 2011 preferred range of 40 to 60, but IOM, as summarised by NIH ODS, links levels above 50 ng/mL (125 nmol/L) with potential adverse effects, particularly above 60.", ask: ["Should I lower my supplement dose at this level?"], sources: ["ods-vitd", "endo-2011"], sourceUrl: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/" }, // 50 to 60
      { min: 60, max: 100, label: "Higher than guidelines target", state: "high", evidence: "Guideline cutoff", meaning: "Above the level where IOM flags potential adverse effects.", ask: ["Should I reduce or stop my vitamin D supplement, and should we check calcium?"], sources: ["ods-vitd"], sourceUrl: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/" }, // 60 to 100
      { min: 100, max: null, label: "High", state: "high", evidence: "Guideline cutoff", meaning: "NIH ODS notes vitamin D toxicity typically comes with levels above 150 ng/mL and raised blood calcium. A value above 100 is worth discussing promptly with your doctor, especially if you take high dose supplements.", ask: ["Can we check my serum calcium and review my supplement dose?"], sources: ["ods-vitd"], sourceUrl: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/" }, // 100 and above
    ], // end of vitamin D bands
  }, // vitamin D ends here
]; // end of marker list

// Convert a value from any listed unit into the marker's primary unit.
export function toPrimaryUnit(marker: Marker, value: number, unit: string): number { // returns the converted value
  const option = marker.units.find((u) => u.unit === unit); // find the chosen unit
  const factor = option ? option.toPrimary : 1; // fall back to no conversion if the unit is unknown
  return value * factor; // multiply to convert
} // end of toPrimaryUnit

// Find the band a value falls in, respecting sex specific bands.
export function findBand(marker: Marker, value: number, sex: Sex): Band | undefined { // returns the matching band
  return marker.bands.find((b) => (b.sex === undefined || b.sex === sex) && value >= b.min && (b.max === null || value < b.max)); // first band whose sex and range both match
} // end of findBand
