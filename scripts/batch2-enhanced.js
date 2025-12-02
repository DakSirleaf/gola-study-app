// Batch 2 Enhanced Questions (40 unique)
const batch2 = [
  {
    id: '49',
    recall: 'LEAST WT GAIN ANTIPSYCHOTICS',
    question: 'Which atypical antipsychotic has the least weight gain risk?',
    options: [
      'Olanzapine (Zyprexa).',
      'Clozapine (Clozaril).',
      'Aripiprazole (Abilify).',
      'Risperidone (Risperdal).'
    ],
    correctAnswer: 2,
    rationale: 'Aripiprazole, ziprasidone, lurasidone: weight-neutral atypicals with minimal metabolic effects. (APA)'
  },
  {
    id: '50',
    recall: 'THERAPY FOR PTSD',
    question: 'Evidence-based therapy specifically for PTSD nightmares?',
    options: [
      'Image Rehearsal Therapy (IRT).',
      'Cognitive Behavioral Therapy.',
      'Psychoanalysis.',
      'Group therapy.'
    ],
    correctAnswer: 0,
    rationale: 'IRT and EMDR target trauma-related nightmares; cognitive rescripting reduces frequency. (APA)'
  },
  {
    id: '51',
    recall: 'ALCOHOL WITHDRAWAL HEPATIC',
    question: 'Preferred benzodiazepine for alcohol withdrawal in liver disease?',
    options: [
      'Diazepam (Valium).',
      'Lorazepam (Ativan).',
      'Chlordiazepoxide (Librium).',
      'Clonazepam (Klonopin).'
    ],
    correctAnswer: 1,
    rationale: 'Lorazepam undergoes glucuronidation, not hepatic oxidation; safe in liver impairment. (ASAM)'
  },
  {
    id: '52',
    recall: 'CIWA SCORE BENZO',
    question: 'CIWA-Ar score indicating need for PRN benzodiazepine?',
    options: [
      '4.',
      '8.',
      '20.',
      '30.'
    ],
    correctAnswer: 1,
    rationale: 'CIWA ≥8: moderate withdrawal requiring PRN benzo; ≥15 requires scheduled dosing. (ASAM)'
  },
  {
    id: '53',
    recall: '8 YEARS OLD PLAY WITH TOYS (SEX)',
    question: 'An 8-year-old demonstrates sexual acts with dolls. Immediate action?',
    options: [
      'Call parent for conference.',
      'Report to Child Protective Services.',
      'Ignore as normal play.',
      'Refer to therapy only.'
    ],
    correctAnswer: 1,
    rationale: 'Sexualized play in prepubescent child: indicator of sexual abuse; mandated reporting. (CDC)'
  },
  {
    id: '54',
    recall: 'TEGRETOL AND ERYTHROMYCIN',
    question: 'Patient on Tegretol (carbamazepine) starts erythromycin. Expected interaction?',
    options: [
      'Decrease Tegretol dose.',
      'Increase Tegretol dose.',
      'Discontinue erythromycin.',
      'No dose adjustment needed.'
    ],
    correctAnswer: 0,
    rationale: 'Erythromycin inhibits CYP3A4, increasing carbamazepine levels; reduce Tegretol dose to prevent toxicity. (FDA)'
  },
  {
    id: '55',
    recall: 'APPRECIATIVE INQUIRY',
    question: 'Appreciative Inquiry organizational change model focuses on:',
    options: [
      'Root cause analysis of errors.',
      'Organizational strengths and successes.',
      'Financial deficits.',
      'Disciplinary procedures.'
    ],
    correctAnswer: 1,
    rationale: 'Appreciative Inquiry: strength-based approach emphasizing what works, not problems.'
  },
  {
    id: '56',
    recall: 'RECOVERY MODEL',
    question: 'Core principle of the Recovery Model?',
    options: [
      'Medication compliance.',
      'Hope and patient empowerment.',
      'Provider-directed treatment.',
      'Cure of mental illness.'
    ],
    correctAnswer: 1,
    rationale: 'Recovery Model: hope-oriented, patient-centered, emphasizes personal growth beyond symptom control. (SAMHSA)'
  },
  {
    id: '57',
    recall: 'FAMILY THERAPY: TRIANGULATION',
    question: 'In Bowen Family Systems, triangulation refers to:',
    options: [
      'Involving third person to stabilize a two-person conflict.',
      'Family enmeshment.',
      'Mirroring emotions.',
      'Projection identification.'
    ],
    correctAnswer: 0,
    rationale: 'Triangulation: two-person system recruits third party to reduce anxiety and tension.'
  },
  {
    id: '58',
    recall: 'BRAIN PARTS... EXECUTIVE FUNCTION',
    question: 'Brain region responsible for executive functions (planning, organizing, decision-making)?',
    options: [
      'Occipital lobe.',
      'Dorsolateral prefrontal cortex.',
      'Cerebellum.',
      'Temporal lobe.'
    ],
    correctAnswer: 1,
    rationale: 'Dorsolateral prefrontal cortex: planning, working memory, cognitive flexibility, executive control.'
  },
  {
    id: '59',
    recall: 'ACUTE DYSTONIA',
    question: 'First-line treatment for acute dystonic reaction?',
    options: [
      'Haloperidol.',
      'Benztropine (Cogentin).',
      'Lorazepam.',
      'Lithium.'
    ],
    correctAnswer: 1,
    rationale: 'Benztropine or diphenhydramine: anticholinergic reversal of acute dystonia within minutes. (FDA)'
  },
  {
    id: '60',
    recall: 'KAVA KAVA',
    question: 'Kava should be avoided with which medication class due to additive sedation?',
    options: [
      'SSRIs.',
      'Benzodiazepines.',
      'Acetaminophen.',
      'NSAIDs.'
    ],
    correctAnswer: 1,
    rationale: 'Kava + CNS depressants (benzos, alcohol): additive sedation, respiratory depression risk. (FDA)'
  },
  {
    id: '61',
    recall: 'FIBROMYALGIA',
    question: 'FDA-approved first-line pharmacotherapy for fibromyalgia?',
    options: [
      'Duloxetine (Cymbalta) or Pregabalin (Lyrica).',
      'Benzodiazepines.',
      'Haloperidol.',
      'Lithium.'
    ],
    correctAnswer: 0,
    rationale: 'FDA-approved: duloxetine, milnacipran (SNRIs), pregabalin; reduce pain and improve function. (FDA)'
  },
  {
    id: '62',
    recall: 'MAN WIFE DIES... SAY GOOD ABOUT HER',
    question: 'Widower remembers only positive qualities of deceased wife. Defense mechanism?',
    options: [
      'Denial.',
      'Idealization.',
      'Projection.',
      'Splitting.'
    ],
    correctAnswer: 1,
    rationale: 'Idealization: exaggerating positive attributes to cope with loss or ambivalence.'
  },
  {
    id: '63',
    recall: 'RISPERDAL METABOLIC',
    question: 'Monitoring for metabolic syndrome on antipsychotics includes measuring:',
    options: [
      'Head circumference.',
      'Waist circumference.',
      'Arm span.',
      'Height only.'
    ],
    correctAnswer: 1,
    rationale: 'Metabolic monitoring: waist circumference, BMI, fasting glucose, lipids per APA guidelines. (APA)'
  },
  {
    id: '64',
    recall: 'LITHIUM AND INDOCIN',
    question: 'Patient on lithium starts ibuprofen (NSAID). Expected effect on lithium?',
    options: [
      'Lithium levels increase.',
      'Lithium levels decrease.',
      'Must discontinue NSAID.',
      'No interaction.'
    ],
    correctAnswer: 0,
    rationale: 'NSAIDs reduce renal lithium clearance, increasing levels; monitor closely, consider dose reduction. (FDA)'
  },
  {
    id: '65',
    recall: 'MMSE THOUGHT PROCESS VS CONTENT',
    question: 'Suicidal ideation is classified as:',
    options: [
      'Thought process.',
      'Thought content.',
      'Insight.',
      'Judgment.'
    ],
    correctAnswer: 1,
    rationale: 'Thought content: "what" patient thinks (delusions, SI/HI); process: "how" they think.'
  },
  {
    id: '66',
    recall: 'REGLAN',
    question: 'Long-term metoclopramide (Reglan) use increases risk for:',
    options: [
      'Tardive dyskinesia.',
      'Renal calculi.',
      'Dermatitis.',
      'Gout.'
    ],
    correctAnswer: 0,
    rationale: 'Metoclopramide: dopamine antagonist; FDA black box warning for TD with prolonged use. (FDA)'
  },
  {
    id: '67',
    recall: 'SERIAL 7',
    question: 'Serial 7s test (subtracting 7 from 100) assesses:',
    options: [
      'Long-term memory.',
      'Concentration and attention.',
      'Language fluency.',
      'Visuospatial ability.'
    ],
    correctAnswer: 1,
    rationale: 'Serial 7s: tests sustained attention, working memory, calculation ability.'
  },
  {
    id: '68',
    recall: 'CHILD WEIGHT LOSS',
    question: 'Irritable toddler with anorexia and developmental regression. Priority screening?',
    options: [
      'Lead level.',
      'Iron.',
      'Zinc.',
      'Magnesium.'
    ],
    correctAnswer: 0,
    rationale: 'Lead toxicity: anorexia, irritability, developmental delays; screen high-risk children. (CDC)'
  },
  {
    id: '69',
    recall: 'THOUGHT DISORDER',
    question: 'Proverb interpretation tests:',
    options: [
      'Abstract thinking.',
      'Serial calculation.',
      'Recall memory.',
      'Object naming.'
    ],
    correctAnswer: 0,
    rationale: 'Proverbs assess abstract vs concrete thinking; impaired in schizophrenia, dementia, autism.'
  },
  {
    id: '70',
    recall: 'PREVENT ODD TO CONDUCT',
    question: 'Evidence-based intervention to prevent progression from ODD to Conduct Disorder?',
    options: [
      'Stimulant medication.',
      'Parent Management Training.',
      'Residential placement.',
      'Detention programs.'
    ],
    correctAnswer: 1,
    rationale: 'Parent Management Training: evidence-based behavioral intervention preventing CD progression. (APA)'
  },
  {
    id: '71',
    recall: 'CHILD INPATIENT PARENTS CONCERNED',
    question: 'When should discharge planning and parent education begin for pediatric inpatient?',
    options: [
      'At discharge.',
      'Upon admission.',
      'After discharge.',
      'Not necessary.'
    ],
    correctAnswer: 1,
    rationale: 'Discharge planning begins at admission; early family engagement improves outcomes, reduces readmission. (TJC)'
  },
  {
    id: '72',
    recall: 'ANTISOCIAL PERSONALITY D/O',
    question: 'Individuals with Antisocial Personality Disorder have elevated risk for:',
    options: [
      'Suicide only.',
      'Interpersonal violence and homicide.',
      'Panic disorder.',
      'Psychotic disorder.'
    ],
    correctAnswer: 1,
    rationale: 'ASPD: disregard for rights of others, aggression, impulsivity; high violence risk. (DSM-5-TR)'
  },
  {
    id: '73',
    recall: 'HIV DEMENTIA EARLY SIGNS',
    question: 'Earliest cognitive symptom of HIV-Associated Neurocognitive Disorder (HAND)?',
    options: [
      'Amnesia.',
      'Psychomotor slowing and impaired concentration.',
      'Aphasia.',
      'Apraxia.'
    ],
    correctAnswer: 1,
    rationale: 'HAND: subcortical dementia with early slowing, attention deficits; cortical signs (aphasia) rare. (CDC)'
  },
  {
    id: '74',
    recall: 'PSEUDO DEMENTIA',
    question: 'Depression mimicking dementia (pseudodementia) is characterized by:',
    options: [
      'Insidious onset, "near-miss" answers.',
      'Rapid onset, "I don\'t know" responses, reversible.',
      'Irreversible cognitive decline.',
      'Lewy bodies on autopsy.'
    ],
    correctAnswer: 1,
    rationale: 'Pseudodementia: rapid onset, effort-dependent, "don\'t know" answers; reverses with depression treatment.'
  },
  {
    id: '75',
    recall: 'RISK FOR SUICIDE',
    question: 'Highest demographic risk for completed suicide?',
    options: [
      'Adolescent female.',
      'Elderly White male, divorced/widowed.',
      'Married Hispanic male.',
      'Young mother.'
    ],
    correctAnswer: 1,
    rationale: 'Suicide risk: elderly White males, divorced/widowed, firearms access, substance use. (CDC)'
  },
  {
    id: '76',
    recall: 'NEW ONSET BIPOLAR ADOLESCENT',
    question: 'First intervention for newly diagnosed Bipolar Disorder in adolescent?',
    options: [
      'Start mood stabilizer immediately.',
      'Psychoeducation for patient and family.',
      'Immediate hospitalization.',
      'Psychotherapy only.'
    ],
    correctAnswer: 1,
    rationale: 'Psychoeducation foundational: illness understanding, medication adherence, relapse prevention, family involvement. (APA)'
  },
  {
    id: '77',
    recall: 'PT SHOUTS SHE WAS RAPED',
    question: 'Agitated patient shouts she was raped. Immediate priority?',
    options: [
      'Call police immediately.',
      'Reassure patient she is in a safe environment.',
      'Administer sedation.',
      'Ignore and walk away.'
    ],
    correctAnswer: 1,
    rationale: 'Trauma-informed care: establish safety first, then assess for acute injuries/evidence collection. (SAMHSA)'
  },
  {
    id: '78',
    recall: 'DISCREPANCY CLINICAL TRIALS... CHILDREN PLACEBO',
    question: 'Key difference in pediatric vs adult antidepressant trials?',
    options: [
      'Children show higher placebo response rates.',
      'Children show reduced placebo response rates.',
      'No difference in placebo rates.',
      'Adults cannot receive placebo.'
    ],
    correctAnswer: 0,
    rationale: 'Pediatric depression trials: higher placebo response (30-50%) complicates drug efficacy demonstration. (FDA)'
  },
  {
    id: '79',
    recall: 'EPS',
    question: 'Dopamine pathway responsible for extrapyramidal symptoms (EPS)?',
    options: [
      'Mesolimbic pathway.',
      'Nigrostriatal pathway.',
      'Tuberoinfundibular pathway.',
      'Mesocortical pathway.'
    ],
    correctAnswer: 1,
    rationale: 'Nigrostriatal pathway: motor control; D2 blockade causes EPS (dystonia, akathisia, parkinsonism). (Neuropharmacology)'
  },
  {
    id: '80',
    recall: 'CHILD SAW SHOOTING... FEARFUL',
    question: 'Child witnessed shooting 2 weeks ago, now has pervasive worry about death. Likely diagnosis?',
    options: [
      'Generalized Anxiety Disorder.',
      'Acute Stress Disorder.',
      'PTSD.',
      'Major Depressive Disorder.'
    ],
    correctAnswer: 1,
    rationale: 'Acute Stress Disorder: trauma symptoms 3 days to 1 month post-event; PTSD if >1 month. (DSM-5-TR)'
  },
  {
    id: '81',
    recall: 'CHILD SEES MONSTERS',
    question: 'A 4-year-old reports seeing "monsters" at night. Assessment?',
    options: [
      'Normal developmental fear.',
      'Early-onset schizophrenia.',
      'PTSD.',
      'Intellectual disability.'
    ],
    correctAnswer: 0,
    rationale: 'Ages 3-6: normal developmental fears (dark, monsters, separation); magical thinking common.'
  },
  {
    id: '82',
    recall: 'WAKES UP SCREAMING... SLEEP PROBLEM',
    question: 'Child with night terrors (sleep terrors). Important assessment factor?',
    options: [
      'Family history of parasomnias.',
      'Abuse history.',
      'Diet.',
      'School performance.'
    ],
    correctAnswer: 0,
    rationale: 'Night terrors: strong genetic component; assess family history of parasomnias, sleep disorders.'
  },
  {
    id: '83',
    recall: 'VETERAN SAD REMEMBERS EVENT',
    question: 'Veteran reports sadness when remembering deceased friend but functions well. Treatment?',
    options: [
      'Antidepressant and trauma therapy.',
      'Supportive therapy, encourage pre-war activities.',
      'Exposure therapy.',
      'Psychiatric hospitalization.'
    ],
    correctAnswer: 1,
    rationale: 'Uncomplicated grief: supportive care, normalize emotions, encourage functioning and social connection.'
  },
  {
    id: '84',
    recall: 'HERPES 3 WEEKS',
    question: 'Patient distressed 3 weeks after herpes diagnosis, difficulty coping. Diagnosis?',
    options: [
      'Adjustment Disorder.',
      'Major Depression.',
      'PTSD.',
      'Generalized Anxiety Disorder.'
    ],
    correctAnswer: 0,
    rationale: 'Adjustment Disorder: emotional/behavioral symptoms within 3 months of identifiable stressor. (DSM-5-TR)'
  },
  {
    id: '85',
    recall: 'NURSE ATTACKED 3 WEEKS AGO',
    question: 'Nurse assaulted 3 weeks ago with intrusive memories, hypervigilance. Diagnosis?',
    options: [
      'Acute Stress Disorder.',
      'PTSD.',
      'Adjustment Disorder.',
      'Generalized Anxiety Disorder.'
    ],
    correctAnswer: 0,
    rationale: 'Acute Stress Disorder: trauma symptoms 3 days to 1 month; becomes PTSD if persists >1 month. (DSM-5-TR)'
  },
  {
    id: '86',
    recall: 'PATIENT 2000 CALORIE BUT STAFF GIVING FOOD',
    question: 'Risk when rapidly refeeding severely malnourished anorexia patient?',
    options: [
      'Refeeding syndrome.',
      'Hyperkalemia.',
      'Hyperphosphatemia.',
      'Metabolic alkalosis.'
    ],
    correctAnswer: 0,
    rationale: 'Refeeding syndrome: hypophosphatemia, hypokalemia, hypomagnesemia; cardiac/respiratory failure risk; slow refeeding essential. (APA)'
  },
  {
    id: '87',
    recall: 'GIRL SCHIZOTYPAL',
    question: 'Best intervention for adolescent with Schizotypal Personality Disorder and social deficits?',
    options: [
      'Social skills training.',
      'Antipsychotic monotherapy.',
      'Social isolation.',
      'ECT.'
    ],
    correctAnswer: 0,
    rationale: 'Schizotypal PD: social skills training addresses interpersonal deficits; low-dose antipsychotics for perceptual distortions. (APA)'
  },
  {
    id: '88',
    recall: 'LISDEXAMFETAMINE (VYVANSE) FOR BINGE EATING',
    question: 'FDA-approved medication for Binge Eating Disorder?',
    options: [
      'Lisdexamfetamine (Vyvanse).',
      'Amphetamine/dextroamphetamine (Adderall).',
      'Methylphenidate (Ritalin).',
      'Atomoxetine (Strattera).'
    ],
    correctAnswer: 0,
    rationale: 'Vyvanse: only FDA-approved medication for moderate-to-severe Binge Eating Disorder. (FDA)'
  }
];

console.log(JSON.stringify(batch2, null, 2));
