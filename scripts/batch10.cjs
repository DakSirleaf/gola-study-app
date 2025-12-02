const batch10 = `  {
    id: '206',
    recall: 'SUBOXONE INITIATION TIMING COWS WITHDRAWAL',
    question: 'A patient with opioid use disorder last used heroin 16 hours ago and has a COWS score of 14. When should buprenorphine/naloxone be initiated?',
    options: [
      'Immediately after last use.',
      'Now—moderate withdrawal is present.',
      'Wait 72 hours for complete abstinence.',
      'Only if methadone has failed.'
    ],
    correctAnswer: 1,
    rationale: 'Buprenorphine initiated when COWS ≥13 (moderate withdrawal) to prevent precipitated withdrawal (SAMHSA).'
  },
  {
    id: '207',
    recall: 'ABC AIRWAY BREATHING CIRCULATION OVERDOSE PRIORITY',
    question: 'A patient arrives confused and drowsy after taking an unknown number of pills. What is the FIRST priority?',
    options: [
      'Explore suicidal intent.',
      'Assess airway, breathing, and circulation.',
      'Begin crisis counseling.',
      'Contact family for collateral.'
    ],
    correctAnswer: 1,
    rationale: 'Medical stability (ABCs) always precedes psychiatric assessment.'
  },
  {
    id: '208',
    recall: 'ERIKSON INTEGRITY VS DESPAIR OLDER ADULT',
    question: 'An 80-year-old reflects on life accomplishments and expresses satisfaction despite losses. Which Erikson stage is this?',
    options: [
      'Generativity vs Stagnation.',
      'Intimacy vs Isolation.',
      'Integrity vs Despair.',
      'Autonomy vs Shame.'
    ],
    correctAnswer: 2,
    rationale: 'Late adulthood: life review, acceptance = integrity; regret = despair.'
  },
  {
    id: '209',
    recall: 'CHILD SEXUAL ABUSE AGE INAPPROPRIATE BEHAVIOR',
    question: 'A 5-year-old demonstrates sexual touching and says, "My cousin showed me this game." What should the PMHNP suspect?',
    options: [
      'Normal behavior.',
      'Exposure to sexual content or possible abuse.',
      'Anxiety disorder.',
      'ADHD.'
    ],
    correctAnswer: 1,
    rationale: 'Age-inappropriate sexual knowledge requires immediate concern for exposure or abuse.'
  },
  {
    id: '210',
    recall: 'POSTPARTUM DEPRESSION OB COLLABORATION',
    question: 'A postpartum patient reports depressive symptoms. What is the MOST effective intervention?',
    options: [
      'Advise avoiding discussion with OB.',
      'Treat independently without communication.',
      'Coordinate care collaboratively with OB.',
      'Recommend waiting 6 months for hormones to stabilize.'
    ],
    correctAnswer: 2,
    rationale: 'Collaborative integrated care improves outcomes in perinatal mental health.'
  },
  {
    id: '211',
    recall: 'PSEUDODEMENTIA DEPRESSION MEMORY IMPAIRMENT',
    question: 'A patient with severe depression performs poorly on serial 7s and has trouble with short-term recall. What is the MOST likely cause?',
    options: [
      'Early-onset dementia.',
      'Pseudodementia due to depression.',
      'Stroke.',
      'Traumatic brain injury.'
    ],
    correctAnswer: 1,
    rationale: 'Depression impairs concentration/memory; improves as depression improves.'
  },
  {
    id: '212',
    recall: 'CHILD SEXUAL ABUSE MANDATORY REPORTING',
    question: 'A 6-year-old reports sexualized touching and says, "My cousin plays with me like this." What is the PMHNP\\'s immediate action?',
    options: [
      'Ask for more details before reacting.',
      'Involve the parent and initiate mandatory reporting.',
      'Assume it is normal behavior.',
      'Schedule follow-up in 3 months.'
    ],
    correctAnswer: 1,
    rationale: 'Suspected sexual abuse requires immediate reporting and parental involvement.'
  },
  {
    id: '213',
    recall: 'SIBLING SEXUAL ABUSE SAFETY REPORTING',
    question: 'A child discloses being sodomized by an older sibling. What is the FIRST action?',
    options: [
      'Schedule therapy next week.',
      'Ask for explicit details.',
      'Ensure safety from sibling and report abuse.',
      'Recommend family therapy.'
    ],
    correctAnswer: 2,
    rationale: 'Safety and mandatory reporting take priority.'
  },
  {
    id: '214',
    recall: 'SCHIZOPHRENIFORM TO SCHIZOPHRENIA SOCIAL SKILLS',
    question: 'A patient diagnosed with schizophreniform disorder continues to show symptoms beyond 6 months. What intervention BEST supports functioning?',
    options: [
      'Ignore the change and keep same diagnosis.',
      'Enroll in structured social skills training.',
      'Stop all treatment until reassessment.',
      'Tell patient schizophrenia cannot be treated.'
    ],
    correctAnswer: 1,
    rationale: 'Social skills deficits worsen long-term function; early training improves outcomes (DSM-5-TR).'
  },
  {
    id: '215',
    recall: 'ACUTE STRESS DISORDER ASD TRAUMA TIMING',
    question: 'A patient has intrusive thoughts, hyperarousal, and avoidance 10 days after a traumatic event. What is the likely diagnosis?',
    options: [
      'PTSD.',
      'Acute Stress Disorder.',
      'Adjustment Disorder.',
      'Panic Disorder.'
    ],
    correctAnswer: 1,
    rationale: 'ASD occurs 3 days–1 month after trauma; PTSD >1 month (DSM-5-TR).'
  },
  {
    id: '216',
    recall: 'ANTIPSYCHOTIC EPS PARKINSONISM DOPAMINE',
    question: 'A patient develops tremor, rigidity, and bradykinesia after taking antipsychotics. What is the MOST likely cause?',
    options: [
      'Acetylcholine excess.',
      'Dopamine depletion in basal ganglia.',
      'Serotonin deficiency.',
      'Norepinephrine excess.'
    ],
    correctAnswer: 1,
    rationale: 'Antipsychotics block dopamine → extrapyramidal symptoms/Parkinsonism.'
  },
  {
    id: '217',
    recall: 'LAMOTRIGINE LAMICTAL WEIGHT NEUTRAL',
    question: 'Which mood stabilizer has the LEAST risk of weight gain?',
    options: [
      'Depakote.',
      'Lithium.',
      'Lamotrigine.',
      'Olanzapine.'
    ],
    correctAnswer: 2,
    rationale: 'Lamotrigine is weight neutral but carries risk of Stevens-Johnson Syndrome (FDA).'
  },
  {
    id: '218',
    recall: 'SUBSTANCE USE HOMICIDE VIOLENCE RISK',
    question: 'Which patient population has the highest risk for homicidal behavior?',
    options: [
      'Depression.',
      'Schizophrenia.',
      'Substance use disorders.',
      'Generalized anxiety.'
    ],
    correctAnswer: 2,
    rationale: 'Substance use → impaired judgment → increased violence risk.'
  },
  {
    id: '219',
    recall: 'TOURETTE SYNDROME DOPAMINE TICS',
    question: 'Tourette syndrome is primarily associated with dysregulation of which neurotransmitter?',
    options: [
      'Serotonin.',
      'Dopamine.',
      'GABA.',
      'Glutamate.'
    ],
    correctAnswer: 1,
    rationale: 'Tourette tics linked to dopamine hyperactivity; dopamine antagonists reduce tics.'
  },
  {
    id: '220',
    recall: 'HIPPOCAMPUS ANXIETY MEMORY CONSOLIDATION',
    question: 'Chronic anxiety often leads to impaired consolidation of new memories. Which brain region is implicated?',
    options: [
      'Thalamus.',
      'Hippocampus.',
      'Parietal cortex.',
      'Occipital cortex.'
    ],
    correctAnswer: 1,
    rationale: 'Hippocampus responsible for memory formation; affected by stress hormones.'
  },
  {
    id: '221',
    recall: 'ANOREXIA BMI 14 INPATIENT ADMISSION',
    question: 'A patient with anorexia nervosa has a BMI of 14, bradycardia, and orthostatic hypotension. What is the MOST appropriate action?',
    options: [
      'Outpatient CBT.',
      'Immediate inpatient hospitalization.',
      'Appetite stimulants.',
      'Reassess in 1 week.'
    ],
    correctAnswer: 1,
    rationale: 'BMI <15 + vital sign instability = inpatient level of care (APA).'
  },
  {
    id: '222',
    recall: 'DEPAKOTE HCG PREGNANCY TEST TERATOGENIC',
    question: 'Before prescribing Depakote to a reproductive-age woman, the PMHNP should:',
    options: [
      'Obtain prolactin level.',
      'Check HCG for pregnancy.',
      'Perform stress test.',
      'Order EEG.'
    ],
    correctAnswer: 1,
    rationale: 'Depakote is teratogenic; requires pregnancy screening (FDA).'
  },
  {
    id: '223',
    recall: 'CHILD MASTURBATION PHALLIC STAGE NORMAL',
    question: 'A 5-year-old is found touching their genitals and shows curiosity about bodies. What does this behavior indicate?',
    options: [
      'Sexual abuse.',
      'Normal phallic stage development.',
      'Conduct disorder.',
      'Hypersexuality.'
    ],
    correctAnswer: 1,
    rationale: 'Ages 3–6: normal sexual exploration; red flags = coercion, penetration, trauma signs.'
  },
  {
    id: '224',
    recall: 'EXECUTIVE FUNCTION DORSOLATERAL PREFRONTAL CORTEX',
    question: 'Which brain region is most responsible for executive functioning?',
    options: [
      'Occipital cortex.',
      'Dorsolateral prefrontal cortex.',
      'Temporal pole.',
      'Brainstem.'
    ],
    correctAnswer: 1,
    rationale: 'DLPFC governs planning, organization, inhibition; impaired in ADHD/schizophrenia.'
  },
  {
    id: '225',
    recall: 'HYPOTHYROID SYMPTOMS TSH SCREENING',
    question: 'A patient with fatigue, weight gain, and cold intolerance should have which test checked first?',
    options: [
      'A1C.',
      'TSH.',
      'Cortisol.',
      'Prolactin.'
    ],
    correctAnswer: 1,
    rationale: 'TSH is first-line screening for hypothyroidism; mimics depression.'
  },
  {
    id: '226',
    recall: 'HYPOTHYROID LAB PATTERN LOW T3 T4 HIGH TSH',
    question: 'Which lab pattern indicates primary hypothyroidism?',
    options: [
      '↑T3/T4, ↓TSH.',
      '↓T3/T4, ↑TSH.',
      '↑TSH, normal T4.',
      '↑T3, normal TSH.'
    ],
    correctAnswer: 1,
    rationale: 'Thyroid failure → pituitary compensates by increasing TSH.'
  },
  {
    id: '227',
    recall: 'ANA STANDARD OF PRACTICE NURSING',
    question: 'Who determines the standard of psychiatric-mental health nursing practice?',
    options: [
      'State legislature.',
      'American Nurses Association (ANA).',
      'Board of Pharmacy.',
      'DEA.'
    ],
    correctAnswer: 1,
    rationale: 'ANA defines national standards; scope = state (ANA).'
  },
  {
    id: '228',
    recall: 'STATE SCOPE OF PRACTICE BON',
    question: 'Who determines the SCOPE of practice for PMHNPs?',
    options: [
      'Federal government.',
      'The patient.',
      'State nursing practice act.',
      'AMA.'
    ],
    correctAnswer: 2,
    rationale: 'Scope varies by state laws and Board of Nursing.'
  },
  {
    id: '229',
    recall: 'DESMOPRESSIN ADH REDUCE URINE ENURESIS',
    question: 'Desmopressin is used to:',
    options: [
      'Increase urine output.',
      'Reduce urine production.',
      'Treat hypertension.',
      'Increase cortisol levels.'
    ],
    correctAnswer: 1,
    rationale: 'Desmopressin is ADH analog → reduces urine; treats diabetes insipidus/nocturnal enuresis (FDA).'
  },`;

console.log(batch10);
