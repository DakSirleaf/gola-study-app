// Manual duplicate analysis for Batch 10
// Run this with: node scripts/analyze-batch10.js

// Since we can't easily import TS, we'll do manual keyword analysis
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

const batch10Items = [
  { id: 401, recall: 'SUBOXONE INITIATION TIMING COWS WITHDRAWAL' },
  { id: 402, recall: 'ABC AIRWAY BREATHING CIRCULATION OVERDOSE PRIORITY' },
  { id: 403, recall: 'NATIVE AMERICAN SPIRITUAL VISIONS CULTURAL' },
  { id: 404, recall: 'ERIKSON INTEGRITY VS DESPAIR OLDER ADULT' },
  { id: 405, recall: 'BIPOLAR MANIA DECREASED SLEEP ELEVATED MOOD' },
  { id: 406, recall: 'MACROCYTIC ANEMIA B12 DEFICIENCY MCV' },
  { id: 407, recall: 'CHILD SEXUAL ABUSE AGE INAPPROPRIATE BEHAVIOR' },
  { id: 408, recall: 'AMYGDALA PANIC FEAR RESPONSE' },
  { id: 409, recall: 'POSTPARTUM DEPRESSION OB COLLABORATION' },
  { id: 410, recall: 'PSEUDODEMENTIA DEPRESSION MEMORY IMPAIRMENT' },
  { id: 411, recall: 'BRIEF SUPPORTIVE THERAPY ACUTE CRISIS' },
  { id: 412, recall: 'SGA ANTIPSYCHOTIC METABOLIC MONITORING LABS' },
  { id: 413, recall: 'TRENDELENBURG SIGN REFERRAL ORTHOPEDICS' },
  { id: 414, recall: 'CHILD SEXUAL ABUSE MANDATORY REPORTING' },
  { id: 415, recall: 'SIBLING SEXUAL ABUSE SAFETY REPORTING' },
  { id: 416, recall: 'SETTING LIMITS AGGRESSIVE PATIENT BOUNDARIES' },
  { id: 417, recall: 'ACT ASSERTIVE COMMUNITY TREATMENT VS RECOVERY MODEL' },
  { id: 418, recall: 'SCHIZOPHRENIFORM TO SCHIZOPHRENIA SOCIAL SKILLS' },
  { id: 419, recall: 'ACUTE STRESS DISORDER ASD TRAUMA TIMING' },
  { id: 420, recall: 'ANTIPSYCHOTIC EPS PARKINSONISM DOPAMINE' },
  { id: 421, recall: 'VENLAFAXINE PCP FALSE POSITIVE EFFEXOR' },
  { id: 422, recall: 'AMYGDALA FEAR ANXIETY' }, // duplicate of 408
  { id: 423, recall: 'LAMOTRIGINE LAMICTAL WEIGHT NEUTRAL' },
  { id: 424, recall: 'LEWY BODY DEMENTIA VISUAL HALLUCINATIONS' },
  { id: 425, recall: 'SUBSTANCE USE HOMICIDE VIOLENCE RISK' },
  { id: 426, recall: 'TOURETTE SYNDROME DOPAMINE TICS' },
  { id: 427, recall: 'HIPPOCAMPUS ANXIETY MEMORY CONSOLIDATION' },
  { id: 428, recall: 'METOCLOPRAMIDE REGLAN ABSORPTION DECREASE' },
  { id: 429, recall: 'METOCLOPRAMIDE REGLAN TARDIVE DYSKINESIA' },
  { id: 430, recall: 'METOCLOPRAMIDE REGLAN EPS' }, // related to 428-429
  { id: 433, recall: 'AMYGDALA FIGHT FLIGHT STRESS' }, // duplicate of 408/422
  { id: 434, recall: 'MANIA BIPOLAR DECREASED SLEEP' }, // duplicate of 405
  { id: 431, recall: 'APPRECIATIVE INQUIRY STRENGTHS BASED' },
  { id: 432, recall: 'JUSTICE ETHICAL PRINCIPLE FAIRNESS' },
  { id: 435, recall: 'ANOREXIA BMI 14 INPATIENT ADMISSION' },
  { id: 436, recall: 'SEXUAL ASSAULT SAFETY STABILIZATION' },
  { id: 437, recall: 'DEPAKOTE HCG PREGNANCY TEST TERATOGENIC' },
  { id: 438, recall: 'DEPAKOTE ABDOMINAL PAIN LFT HEPATOTOXICITY' },
  { id: 439, recall: 'LITHIUM TOXICITY LEVEL 2.3 STOP MEDICATION' },
  { id: 440, recall: 'CLOZAPINE AGRANULOCYTOSIS SORE THROAT' },
  { id: 441, recall: 'SERIAL 7S CONCENTRATION ATTENTION MSE' },
  { id: 442, recall: 'CHILD MASTURBATION PHALLIC STAGE NORMAL' },
  { id: 443, recall: 'FORMAL OPERATIONAL STAGE PIAGET ABSTRACT' },
  { id: 444, recall: 'EXECUTIVE FUNCTION DORSOLATERAL PREFRONTAL CORTEX' },
  { id: 445, recall: 'HYPOTHYROID SYMPTOMS TSH SCREENING' },
  { id: 446, recall: 'HYPOTHYROID LAB PATTERN LOW T3 T4 HIGH TSH' },
  { id: 447, recall: 'ANA STANDARD OF PRACTICE NURSING' },
  { id: 448, recall: 'STATE SCOPE OF PRACTICE BON' },
  { id: 449, recall: 'DESMOPRESSIN ADH REDUCE URINE ENURESIS' },
  { id: 450, recall: 'CAM CONFUSION ASSESSMENT METHOD DELIRIUM' }
];

console.log('=== BATCH 10 DUPLICATE ANALYSIS ===\n');
console.log(`Total items in batch: ${batch10Items.length}`);
console.log(`Existing questions: ${existingRecalls.length}\n`);

let duplicates = [];
let unique = [];

batch10Items.forEach(item => {
  const recall = item.recall;

  // Check for duplicates
  let isDuplicate = false;
  let matchedWith = null;

  for (let i = 0; i < existingRecalls.length; i++) {
    const existing = existingRecalls[i];

    // Check for keyword overlap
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

console.log('\n=== SAMPLE DUPLICATES ===');
duplicates.slice(0, 10).forEach(item => {
  console.log(`Item ${item.id}: ${item.recall}`);
  console.log(`  → Matches ID ${item.matchedWith.id}: ${item.matchedWith.recall}\n`);
});
