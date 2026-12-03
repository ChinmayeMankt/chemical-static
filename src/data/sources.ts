// This file lists every source the site cites, so each claim can be traced to a real document.

// The kinds of evidence a source can be, used to label it honestly on the page.
export type SourceKind = "Guideline" | "Randomised trial" | "Meta analysis" | "Cohort study" | "Diagnostic study" | "Review" | "Government data" | "Standard" | "Fact sheet" | "Lab study"; // allowed evidence labels

// The shape of one source entry.
export interface Source { // one cited document
  id: string; // short stable key used by the Cite component
  title: string; // the document title as published
  publisher: string; // who published it (body, journal, ministry)
  year: number; // year of publication or last update
  kind: SourceKind; // what type of evidence this is
  url: string; // a public link to the document
} // end of the Source shape

// The ordered list of sources; the order here sets the citation numbers on the page.
export const SOURCES: Source[] = [ // start of the source list
  { id: "who-ferritin-2020", title: "WHO guideline on use of ferritin concentrations to assess iron status in individuals and populations", publisher: "World Health Organization", year: 2020, kind: "Guideline", url: "https://www.ncbi.nlm.nih.gov/books/NBK569876/" }, // WHO ferritin cutoffs
  { id: "aga-2020", title: "AGA Clinical Practice Guidelines on the Gastrointestinal Evaluation of Iron Deficiency Anemia (Ko et al.)", publisher: "Gastroenterology", year: 2020, kind: "Guideline", url: "https://www.gastrojournal.org/article/S0016-5085(20)34847-2/fulltext" }, // AGA ferritin 45 cutoff
  { id: "mast-1998", title: "Clinical utility of the soluble transferrin receptor and comparison with serum ferritin in several populations (Mast et al.)", publisher: "Clinical Chemistry", year: 1998, kind: "Diagnostic study", url: "https://pubmed.ncbi.nlm.nih.gov/9550557/" }, // ferritin 30 accuracy study
  { id: "verdon-2003", title: "Iron supplementation for unexplained fatigue in non-anaemic women: double blind randomised placebo controlled trial (Verdon et al.)", publisher: "BMJ", year: 2003, kind: "Randomised trial", url: "https://pubmed.ncbi.nlm.nih.gov/12763985/" }, // fatigue trial, ferritin up to 50
  { id: "vaucher-2012", title: "Effect of iron supplementation on fatigue in nonanemic menstruating women with low ferritin (Vaucher et al.)", publisher: "CMAJ", year: 2012, kind: "Randomised trial", url: "https://pubmed.ncbi.nlm.nih.gov/22777991/" }, // fatigue trial, ferritin under 50
  { id: "houston-2018", title: "Efficacy of iron supplementation on fatigue and physical capacity in non-anaemic iron-deficient adults (Houston et al.)", publisher: "BMJ Open", year: 2018, kind: "Meta analysis", url: "https://pubmed.ncbi.nlm.nih.gov/29626044/" }, // pooled fatigue trials
  { id: "lee-2020", title: "Psychiatric disorders risk in patients with iron deficiency anemia and association with iron supplementation medications (Lee et al.)", publisher: "BMC Psychiatry", year: 2020, kind: "Cohort study", url: "https://pubmed.ncbi.nlm.nih.gov/32393355/" }, // Taiwan cohort
  { id: "kim-2014", title: "Iron and mechanisms of emotional behavior (Kim and Wessling-Resnick)", publisher: "Journal of Nutritional Biochemistry", year: 2014, kind: "Review", url: "https://pubmed.ncbi.nlm.nih.gov/25154570/" }, // mechanism review
  { id: "nice-ng239", title: "Vitamin B12 deficiency in over 16s: diagnosis and management (NG239)", publisher: "NICE", year: 2024, kind: "Guideline", url: "https://www.nice.org.uk/guidance/ng239/chapter/Recommendations" }, // NICE B12 bands
  { id: "ods-b12", title: "Vitamin B12: Fact Sheet for Health Professionals", publisher: "NIH Office of Dietary Supplements", year: 2025, kind: "Fact sheet", url: "https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/" }, // ODS B12, MMA, homocysteine
  { id: "ods-vitd", title: "Vitamin D: Fact Sheet for Health Professionals", publisher: "NIH Office of Dietary Supplements", year: 2025, kind: "Fact sheet", url: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/" }, // ODS vitamin D bands
  { id: "endo-2011", title: "Evaluation, treatment, and prevention of vitamin D deficiency: an Endocrine Society clinical practice guideline (Holick et al.)", publisher: "Journal of Clinical Endocrinology and Metabolism", year: 2011, kind: "Guideline", url: "https://pubmed.ncbi.nlm.nih.gov/21646368/" }, // 2011 thresholds
  { id: "endo-2024", title: "Vitamin D for the Prevention of Disease: An Endocrine Society Clinical Practice Guideline (Demay et al.)", publisher: "Journal of Clinical Endocrinology and Metabolism", year: 2024, kind: "Guideline", url: "https://pubmed.ncbi.nlm.nih.gov/38828931/" }, // 2024 guideline
  { id: "holick-2024", title: "Revisiting Vitamin D Guidelines: A Critical Appraisal of the Literature (Holick)", publisher: "Endocrine Practice", year: 2024, kind: "Review", url: "https://www.endocrinepractice.org/article/S1530-891X(24)00804-8/abstract" }, // dissent on 2024 guideline
  { id: "nice-ng145", title: "Thyroid disease: assessment and management (NG145)", publisher: "NICE", year: 2019, kind: "Guideline", url: "https://www.nice.org.uk/guidance/ng145/chapter/Recommendations" }, // thyroid testing advice
  { id: "klevebrant-2022", title: "Effects of caffeine on anxiety and panic attacks in patients with panic disorder: a systematic review and meta-analysis (Klevebrant and Frick)", publisher: "General Hospital Psychiatry", year: 2022, kind: "Meta analysis", url: "https://pubmed.ncbi.nlm.nih.gov/34871964/" }, // caffeine and anxiety
  { id: "lara-2010", title: "Caffeine, mental health, and psychiatric disorders (Lara)", publisher: "Journal of Alzheimer's Disease", year: 2010, kind: "Review", url: "https://pubmed.ncbi.nlm.nih.gov/20164571/" }, // caffeine review
  { id: "bushman-2014", title: "Low glucose relates to greater aggression in married couples (Bushman et al.)", publisher: "PNAS", year: 2014, kind: "Cohort study", url: "https://pubmed.ncbi.nlm.nih.gov/24733932/" }, // glucose and aggression
  { id: "swami-2022", title: "Hangry in the field: an experience sampling study on the impact of hunger on anger, irritability, and affect (Swami et al.)", publisher: "PLOS ONE", year: 2022, kind: "Cohort study", url: "https://pubmed.ncbi.nlm.nih.gov/35793289/" }, // hunger and irritability
  { id: "dantzer-2008", title: "From inflammation to sickness and depression: when the immune system subjugates the brain (Dantzer et al.)", publisher: "Nature Reviews Neuroscience", year: 2008, kind: "Review", url: "https://pubmed.ncbi.nlm.nih.gov/18073775/" }, // inflammation and mood
  { id: "osimo-2019", title: "Prevalence of low-grade inflammation in depression: a systematic review and meta-analysis of CRP levels (Osimo et al.)", publisher: "Psychological Medicine", year: 2019, kind: "Meta analysis", url: "https://pubmed.ncbi.nlm.nih.gov/31258105/" }, // CRP in depression
  { id: "mprnl-2026", title: "Lok Sabha Starred Question No. 324: Use of Pesticide (MPRNL data 2023 to 26)", publisher: "Ministry of Agriculture and Farmers Welfare, Government of India", year: 2026, kind: "Government data", url: "https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AS324_UyKffp.pdf" }, // latest MPRNL figures
  { id: "mprnl-2018", title: "Monitoring of Pesticide Residues at National Level: Report 2017 to 18 (circulated by FSSAI)", publisher: "Department of Agriculture, Cooperation and Farmers Welfare / FSSAI", year: 2019, kind: "Government data", url: "https://fssai.gov.in/upload/advisories/2019/10/5da705b31ca78Letter_Report_Pesticides_MRL_16_10_2019.pdf" }, // commodity level MPRNL data
  { id: "freire-2013", title: "Pesticides, depression and suicide: a systematic review of the epidemiological evidence (Freire and Koifman)", publisher: "International Journal of Hygiene and Environmental Health", year: 2013, kind: "Review", url: "https://pubmed.ncbi.nlm.nih.gov/23422404/" }, // pesticides and mood
  { id: "braithwaite-2019", title: "Air Pollution (Particulate Matter) Exposure and Associations with Depression, Anxiety, Bipolar, Psychosis and Suicide Risk (Braithwaite et al.)", publisher: "Environmental Health Perspectives", year: 2019, kind: "Meta analysis", url: "https://pubmed.ncbi.nlm.nih.gov/31850801/" }, // PM2.5 and depression
  { id: "block-2009", title: "Air pollution: mechanisms of neuroinflammation and CNS disease (Block and Calderon-Garciduenas)", publisher: "Trends in Neurosciences", year: 2009, kind: "Review", url: "https://pubmed.ncbi.nlm.nih.gov/19716187/" }, // PM mechanism review
  { id: "who-aqg-2021", title: "WHO global air quality guidelines: particulate matter (PM2.5 and PM10), ozone, nitrogen dioxide, sulfur dioxide and carbon monoxide", publisher: "World Health Organization", year: 2021, kind: "Guideline", url: "https://www.who.int/publications/i/item/9789240034228" }, // WHO air guideline
  { id: "naaqs-2009", title: "National Ambient Air Quality Standards (notification of 18 November 2009)", publisher: "Central Pollution Control Board, India", year: 2009, kind: "Standard", url: "https://cpcb.nic.in/uploads/National_Ambient_Air_Quality_Standards.pdf" }, // India air standard
  { id: "chung-2018", title: "How effective are common household preparations on removing pesticide residues from fruit and vegetables? A review (Chung)", publisher: "Journal of the Science of Food and Agriculture", year: 2018, kind: "Review", url: "https://pubmed.ncbi.nlm.nih.gov/29222908/" }, // washing review
  { id: "yang-2017", title: "Effectiveness of Commercial and Homemade Washing Agents in Removing Pesticide Residues on and in Apples (Yang et al.)", publisher: "Journal of Agricultural and Food Chemistry", year: 2017, kind: "Lab study", url: "https://pubmed.ncbi.nlm.nih.gov/29067814/" }, // baking soda wash study
  { id: "carey-2015", title: "Rethinking Rice Preparation for Highly Efficient Removal of Inorganic Arsenic Using Percolating Cooking Water (Carey et al.)", publisher: "PLOS ONE", year: 2015, kind: "Lab study", url: "https://pubmed.ncbi.nlm.nih.gov/26200355/" }, // excess water rice study
  { id: "menon-2021", title: "Improved rice cooking approach to maximise arsenic removal while preserving nutrient elements (Menon et al.)", publisher: "Science of the Total Environment", year: 2021, kind: "Lab study", url: "https://pubmed.ncbi.nlm.nih.gov/33153748/" }, // parboil and absorb method
]; // end of the source list

// Look up a source's citation number (1 based) from its id.
export function sourceNumber(id: string): number { // returns the number shown in brackets
  const index = SOURCES.findIndex((s) => s.id === id); // find where the id sits in the list
  if (index === -1) throw new Error(`Unknown source id: ${id}`); // fail the build loudly if a citation has no source
  return index + 1; // citation numbers start at 1, not 0
} // end of sourceNumber

// Look up the full source record from its id.
export function sourceById(id: string): Source { // returns the matching source
  return SOURCES[sourceNumber(id) - 1]; // reuse the number lookup so unknown ids also throw
} // end of sourceById
