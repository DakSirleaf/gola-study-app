// Manual duplicate analysis for Batch 11
const fs = require('fs');
const path = require('path');

const questionsFile = fs.readFileSync(
  path.join(__dirname, '../src/data/questions.ts'),
  'utf-8'
);

// Extract all IDs and recalls from questions.ts
const questionMatches = questionsFile.matchAll(/id: '(\d+)',\s+recall: '([^']+)'/g);
const existingQuestions = Array.from(questionMatches).map(m => ({
  id: m[1],
  recall: m[2].toUpperCase()
}));
const existingRecalls = existingQuestions.map(q => q.recall);

const batch11Items = [
  { id: 450, recall: 'CAM CONFUSION ASSESSMENT METHOD DELIRIUM' },
  { id: 451, recall: 'REFLECTIVE PRACTICE LEARN FROM CLINICAL DECISIONS' },
  { id: 452, recall: 'MACROCYTIC ANEMIA B12 FOLATE LABS' },
  { id: 453, recall: 'DEPRESSION SHORT TERM MEMORY PSEUDODEMENTIA' },
  { id: 454, recall: 'BOWEN FAMILY THERAPY SELF DIFFERENTIATION' },
  { id: 455, recall: 'HUMANISTIC THERAPY SELF ACTUALIZATION' },
  { id: 456, recall: 'EXISTENTIAL THERAPY MEANING RESPONSIBILITY' },
  { id: 457, recall: 'STRUCTURAL FAMILY THERAPY GENOGRAM MAPPING' },
  { id: 458, recall: 'SNRI CHRONIC PAIN DEPRESSION' },
  { id: 459, recall: 'ERIKSON 12 YEAR OLD INDUSTRY VS INFERIORITY' },
  { id: 460, recall: 'ERIKSON 77 YEAR OLD INTEGRITY VS DESPAIR' },
  { id: 461, recall: 'HERPES ZOSTER SHINGLES ADJUSTMENT DISORDER' },
  { id: 462, recall: 'CHILD PATTERNS RIGIDITY AUTISM SPECTRUM' },
  { id: 463, recall: 'SSRI FIRST LINE LOWEST OVERDOSE LETHALITY' },
  { id: 464, recall: 'ADHD TICS STIMULANTS SWITCH STRATTERA ATOMOXETINE' },
  { id: 465, recall: 'CHILD AGGRESSIVE OUTBURSTS INTERMITTENT EXPLOSIVE DISORDER' },
  { id: 466, recall: 'LACK SLEEP HYPERACTIVE EUPHORIC BIPOLAR MANIA' },
  { id: 467, recall: 'NATIVE AMERICAN SUICIDE CULTURAL WORLDVIEW' },
  { id: 468, recall: 'CHILD SEXUAL ASSAULT INTERVIEW PRIVATELY' },
  { id: 469, recall: 'IDENTIFY RECALL OBJECTS LEARNING MEMORY ASSESSMENT' },
  { id: 470, recall: 'NMS NEUROLEPTIC MALIGNANT SYNDROME CPK WBC LABS' },
  { id: 471, recall: 'CHEEK PAIN CN V TRIGEMINAL NERVE' },
  { id: 472, recall: 'SUBOXONE FDA APPROVED OPIOID WITHDRAWAL' },
  { id: 473, recall: 'ADOLESCENT BRAIN SYNAPTIC PRUNING' },
  { id: 474, recall: 'PUBERTAL GYNECOMASTIA 14 YEAR OLD NORMAL' },
  { id: 475, recall: 'TODDLER IRRITABLE OLDER HOME LEAD LEVEL' },
  { id: 476, recall: 'DUTY TO WARN TARASOFF CASE' },
  { id: 477, recall: '22 MONTH OLD NO EYE CONTACT LINES TOYS AUTISM' },
  { id: 478, recall: 'LITHIUM NSAID INDOCIN INDOMETHACIN TOXICITY' },
  { id: 479, recall: 'ZIMBABWE THINKING TOO MUCH CULTURAL ANXIETY' },
  { id: 480, recall: 'IMPULSIVITY ORBITOFRONTAL CORTEX' },
  { id: 481, recall: 'CLOCK DRAWING VISUOSPATIAL EXECUTIVE FUNCTION' },
  { id: 482, recall: 'ATIVAN FAILED AGITATION IM GEODON ZIPRASIDONE' },
  { id: 483, recall: 'MAOI WASHOUT 2 WEEKS SSRI SEROTONIN SYNDROME' },
  { id: 484, recall: 'ADOLESCENT GENDER IDENTITY CONFIDENTIALITY' },
  { id: 485, recall: 'ENCOPRESIS ASSESS PARENT UNDERSTANDING TOILETING' },
  { id: 486, recall: 'PTSD CORE SYMPTOMS INTRUSION AVOIDANCE HYPERAROUSAL' },
  { id: 487, recall: 'PRESSURED SPEECH DECREASED SLEEP RISKY BEHAVIOR MANIA' },
  { id: 488, recall: 'NO ONE ASKED ME AUTONOMY ETHICAL PRINCIPLE' },
  { id: 489, recall: 'ANOREXIA BMI 14 BRADYCARDIA EKG FIRST' },
  { id: 490, recall: 'AUTISM DSM 5 CRITERIA SOCIAL DEFICITS RESTRICTED BEHAVIORS' },
  { id: 491, recall: 'BINGE EATING DISORDER BINGES NO PURGING' },
  { id: 492, recall: 'UNILATERAL WEAKNESS CONFUSION STROKE RULED OUT CEREBELLUM' },
  { id: 493, recall: 'AGITATION TACHYCARDIA HYPERTENSION ATIVAN IM IV' },
  { id: 494, recall: 'FIBROMYALGIA TCA TRICYCLIC ANTIDEPRESSANT PAIN' },
  { id: 495, recall: 'ER ACUTE ANXIETY CRISIS BRIEF SUPPORTIVE THERAPY' },
  { id: 496, recall: 'HOSPITAL ERRORS ACTIVELY INVOLVED QUALITY IMPROVEMENT' },
  { id: 497, recall: 'RETROSPECTIVE AUDIT CHART REVIEW' },
  { id: 498, recall: 'FAX LABS REHAB CONTINUITY OF CARE' },
  { id: 499, recall: 'COLLABORATE OB PRENATAL MENTAL HEALTH ACCESS' },
  { id: 500, recall: 'HOMICIDAL IDEATION ASSESS INTENT PLAN MEANS DUTY WARN' }
];

console.log('=== BATCH 11 DUPLICATE ANALYSIS ===\n');
console.log(`Total items in batch: ${batch11Items.length}`);
console.log(`Existing questions: ${existingRecalls.length}\n`);

let duplicates = [];
let unique = [];

batch11Items.forEach(item => {
  const recall = item.recall;
  let isDuplicate = false;
  let matchedWith = null;

  for (let i = 0; i < existingRecalls.length; i++) {
    const existing = existingRecalls[i];
    const itemWords = recall.split(' ').filter(w => w.length > 3);
    const existingWords = existing.split(' ').filter(w => w.length > 3);
    const overlap = itemWords.filter(w => existingWords.includes(w));
    const overlapRatio = overlap.length / Math.min(itemWords.length, existingWords.length);

    if (overlapRatio > 0.5) {
      isDuplicate = true;
      matchedWith = { id: existingQuestions[i].id, recall: existing };
      break;
    }
  }

  if (isDuplicate) {
    duplicates.push({ ...item, matchedWith });
  } else {
    unique.push(item);
  }
});

console.log(`DUPLICATES: ${duplicates.length}`);
console.log(`UNIQUE: ${unique.length}\n`);

console.log('=== UNIQUE ITEMS ===');
unique.forEach(item => {
  console.log(`Item ${item.id}: ${item.recall}`);
});

console.log('\n=== SAMPLE DUPLICATES (first 10) ===');
duplicates.slice(0, 10).forEach(item => {
  console.log(`Item ${item.id}: ${item.recall}`);
  console.log(`  → Matches ID ${item.matchedWith.id}: ${item.matchedWith.recall}\n`);
});
