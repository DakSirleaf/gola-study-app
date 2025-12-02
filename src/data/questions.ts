import type { Question } from '../types';

export const questions: Question[] = 
[
  {
    id: '1',
    recall: 'INVOLVEMENT IN SOCIAL JUSTICE, RELIGION CAMPAIGNS, LEGAL RIGHTS, GAY RIGHT ACTIVISM',
    question: 'Which activity aligns with the PMHNP\'s professional role in advocacy?',
    options: [
      'Promoting personal religious beliefs in practice.',
      'Collaborating with legal bodies to advocate for LGBTQ+ rights and social justice.',
      'Focusing solely on clinical duties.',
      'Refusing to treat patients with differing political views.'
    ],
    correctAnswer: 1,
    rationale: 'ANA Code of Ethics mandates advocacy for social justice and vulnerable populations. (ANA)'
  },
  {
    id: '2',
    recall: 'IS IT POSSIBLE TO GET A RANDOM SAMPLE IF YOU ARE DOING RESEARCH ON A PREOPERATIVE PATIENT... IT IS IMPOSSIBLE',
    question: 'A researcher recruits patients already scheduled for surgery. What is the limitation regarding sampling?',
    options: [
      'True random sampling is impossible; this is a convenience sample.',
      'It is a stratified random sample.',
      'It is a cluster sample.',
      'There is no limitation.'
    ],
    correctAnswer: 0,
    rationale: 'Pre-selected patients create convenience sample; random sampling requires entire population access.'
  },
  {
    id: '3',
    recall: 'HIGHEST LEVEL OF EVIDENCE SYSTEMIC REVIEWS OF RCTS',
    question: 'What is considered the highest level of evidence (Level I)?',
    options: [
      'RCT.',
      'Cohort Study.',
      'Systematic Reviews of RCTs.',
      'Expert Opinion.'
    ],
    correctAnswer: 2,
    rationale: 'Level I evidence: systematic reviews/meta-analyses of RCTs per EBP hierarchy.'
  },
  {
    id: '4',
    recall: 'CALCULATE TIME SPENT WITH PT VS RISK MANAGEMENT... INDIRECT VERSUS DIRECT PROCESSES',
    question: 'Calculating time for patient care vs. admin/risk management is known as:',
    options: [
      'Billable hours.',
      'Indirect vs. Direct Processes.',
      'Fixed vs. Variable.',
      'Cost-benefit analysis.'
    ],
    correctAnswer: 1,
    rationale: 'Direct = Patient care; Indirect = Administrative/support tasks.'
  },
  {
    id: '5',
    recall: 'NP PLANNING REFORMS... DISSEMINATE IT? \'THROUGH A COMMUNITY MEETING...\'',
    question: 'Best method to disseminate community reforms for adoption?',
    options: [
      'Journal article.',
      'Community meeting with diverse cultural members.',
      'Email blast.',
      'Poster presentation.'
    ],
    correctAnswer: 1,
    rationale: 'Community meetings ensure stakeholder engagement and culturally appropriate implementation.'
  },
  {
    id: '6',
    recall: 'TESTIFY UNDER OATH... ATTORNEY SAYS DON\'T DISCLOSE... PERSONAL OR PROFESSIONAL INTEGRITY',
    question: 'An attorney advises withholding facts under oath. The NP should prioritize:',
    options: [
      'Fidelity to the patient.',
      'Professional Integrity.',
      'The attorney\'s strategy.',
      'Non-maleficence.'
    ],
    correctAnswer: 1,
    rationale: 'Professional integrity requires truthful testimony despite legal counsel advice. (ANA Ethics)'
  },
  {
    id: '7',
    recall: 'THREE QUESTIONS ON KAVA HERBS...',
    question: 'A patient using Kava must be monitored for:',
    options: [
      'Renal failure.',
      'Hepatotoxicity.',
      'Cardiac arrhythmia.',
      'Stroke.'
    ],
    correctAnswer: 1,
    rationale: 'FDA warns of severe hepatotoxicity risk with kava supplements. (FDA)'
  },
  {
    id: '8',
    recall: 'RURAL CLINIC MINORITIES NO ACCESS... LOBBY, GET AWARENESS',
    question: 'How should an NP address systemic lack of access for minorities in a rural area?',
    options: [
      'Treat individual patients pro-bono.',
      'Lobby legislators and use media to raise awareness.',
      'Refer out.',
      'Do nothing.'
    ],
    correctAnswer: 1,
    rationale: 'Systemic health disparities require policy-level advocacy and public awareness.'
  },
  {
    id: '9',
    recall: 'MOTHER REPORTS CHILD MAD MOST OF TIME... TEMPER TANTRUMS... I CHOSE DMDD',
    question: '9yo with severe outbursts and persistent irritability between episodes. Diagnosis?',
    options: [
      'IED.',
      'ODD.',
      'DMDD.',
      'Bipolar.'
    ],
    correctAnswer: 2,
    rationale: 'DMDD: persistent irritable mood most days plus severe recurrent temper outbursts. (DSM-5-TR)'
  },
  {
    id: '10',
    recall: 'START NEW CONSULTING FIRM... TOOL TO SHOW ECONOMIC VIABILITY... REVENUE AND EXPENSES',
    question: 'To demonstrate the economic viability of a new consulting practice, the NP needs:',
    options: [
      'A marketing plan.',
      'A budget detailing Revenue and Expenses.',
      'A mission statement.',
      'A quality improvement plan.'
    ],
    correctAnswer: 1,
    rationale: 'Budget demonstrates economic viability by comparing projected revenue against expenses.'
  },
  {
    id: '11',
    recall: 'OUTPATIENT PROGRAM TO SUPPORT PATIENT WITH CHRONIC ILLNESS... ACT',
    question: 'Program for patients with severe mental illness and high hospitalization rates?',
    options: [
      'IOP.',
      'PHP.',
      'ACT (Assertive Community Treatment).',
      'CBT group.'
    ],
    correctAnswer: 2,
    rationale: 'ACT: intensive community-based treatment for severe mental illness, reduces hospitalizations. (SAMHSA)'
  },
  {
    id: '12',
    recall: 'APPRECIATIVE INQUIRY... FOCUSES ON STRENGTHS AND COMPETENCIES',
    question: 'The organizational change model "Appreciative Inquiry" focuses on:',
    options: [
      'Root cause of errors.',
      'Strengths and Competencies.',
      'Financial deficits.',
      'Staff disciplinary action.'
    ],
    correctAnswer: 1,
    rationale: 'Appreciative Inquiry: strength-based organizational change model focusing on successes.'
  },
  {
    id: '13',
    recall: 'JUST CULTURE... LEARNING FROM EXPERIENCE',
    question: '"Just Culture" emphasizes:',
    options: [
      'Zero tolerance.',
      'Learning from experience/errors without automatic punishment.',
      'Strict hierarchy.',
      'Individual blame.'
    ],
    correctAnswer: 1,
    rationale: 'Just Culture: learning-focused approach balancing individual accountability with system improvement.'
  },
  {
    id: '14',
    recall: 'PT COMPLAINED DIDN\'T ADD TO CLINICAL TRIAL... CAN\'T AFFORD MED... JUSTICE',
    question: 'Excluding a patient from a trial due to inability to pay for post-trial meds violates:',
    options: [
      'Beneficence.',
      'Autonomy.',
      'Justice.',
      'Veracity.'
    ],
    correctAnswer: 2,
    rationale: 'Justice principle requires fair subject selection regardless of ability to pay. (Belmont Report)'
  },
  {
    id: '15',
    recall: 'CHILD TELLS YOU HE IS GAY... DON\'T TELL PARENTS',
    question: 'Teen discloses sexual orientation, asks to keep secret. NP Action?',
    options: [
      'Tell parents.',
      'Don\'t tell (Maintain confidentiality).',
      'Put in chart for parents to see.',
      'Refuse to treat.'
    ],
    correctAnswer: 1,
    rationale: 'Adolescent confidentiality preserved when no safety risk; maintains therapeutic alliance. (HIPAA/Ethics)'
  },
  {
    id: '16',
    recall: 'EHR DOCUMENTATION ACCOUNTABILITY... VALIDITY PROVEN... ELECTRONIC SIGNATURE',
    question: 'How is authorship/validity of an EHR entry proven in court?',
    options: [
      'Timestamp.',
      'Authorization/Electronic Signature.',
      'Login ID.',
      'Patient name.'
    ],
    correctAnswer: 1,
    rationale: 'Electronic signature provides legal documentation of authorship and accountability.'
  },
  {
    id: '17',
    recall: 'TARASOFF... WARN PERSON IN DANGER',
    question: 'Tarasoff v. Regents established the duty to:',
    options: [
      'Treat involuntarily.',
      'Warn/Protect an intended victim.',
      'Maintain absolute confidentiality.',
      'Report abuse.'
    ],
    correctAnswer: 1,
    rationale: 'Tarasoff: duty to protect identifiable victim supersedes confidentiality.'
  },
  {
    id: '18',
    recall: 'CLINICIAN DISCUSSED BENEFIT... SENT MED... WHAT DID HE DO WRONG? SIGN A CONSENT FORM',
    question: 'NP prescribes a med after discussion but fails to get a signature. Violation?',
    options: [
      'HIPAA.',
      'Informed Consent documentation.',
      'Beneficence.',
      'Standard of Care.'
    ],
    correctAnswer: 1,
    rationale: 'Written informed consent documentation required for legal validity.'
  },
  {
    id: '19',
    recall: 'PATIENT GETTING INFO FROM INTERNET... DISCUSSED AND VERIFIED WITH PROVIDER',
    question: 'Patient worried about symptoms found online. NP response?',
    options: [
      '"Stop using Google."',
      '"Information must be discussed and verified with the provider."',
      '"The internet is always wrong."',
      '"Follow the internet advice."'
    ],
    correctAnswer: 1,
    rationale: 'Provider must validate internet information and provide evidence-based guidance.'
  },
  {
    id: '20',
    recall: 'ASSESS PT TAKING RISPERDAL? WAIST CIRCUMFERENCE... I CHOSE BMI',
    question: 'Monitoring for a patient on Risperidone should include:',
    options: [
      'Thyroid panel.',
      'BMI / Waist Circumference.',
      'Renal panel.',
      'Lithium level.'
    ],
    correctAnswer: 1,
    rationale: 'Antipsychotics require metabolic monitoring: weight, BMI, waist circumference, lipids, glucose. (APA)'
  },
  {
    id: '21',
    recall: 'MMSE SEVERE COGNITION... 17 AND 18',
    question: 'An MMSE score of 17 indicates:',
    options: [
      'Normal.',
      'Mild.',
      'Moderate/Severe impairment.',
      'Superior.'
    ],
    correctAnswer: 2,
    rationale: 'MMSE scoring: 24-30 normal, 18-23 mild, 10-17 moderate, <10 severe impairment.'
  },
  {
    id: '22',
    recall: 'DIAGNOSED ALZHEIMER\'S 3 YRS AGO (MMSE 29)... NOW 26',
    question: 'A patient\'s cognition changes in a way atypical for Alzheimer\'s. NP should:',
    options: [
      'Increase Aricept.',
      'Reconsider the diagnosis (e.g., depression, delirium).',
      'Refer to hospice.',
      'Ignore.'
    ],
    correctAnswer: 1,
    rationale: 'Atypical cognitive decline requires ruling out reversible causes: depression, delirium, medication effects.'
  },
  {
    id: '23',
    recall: 'ACE INHIBITORS TREAT CHF',
    question: 'First-line med for CHF?',
    options: [
      'ACE Inhibitors.',
      'Beta blockers.',
      'Diuretics.',
      'Digoxin.'
    ],
    correctAnswer: 0,
    rationale: 'ACE inhibitors first-line for CHF; reduce mortality and hospitalization. (ACC/AHA)'
  },
  {
    id: '24',
    recall: 'AGGRESSIVE PATIENT BENZO NO EFFECT... IM GEODON',
    question: 'Aggressive patient unresponsive to benzo. Next step?',
    options: [
      'Restraints.',
      'IM Geodon (Ziprasidone).',
      'Oral SSRI.',
      'Isolation.'
    ],
    correctAnswer: 1,
    rationale: 'IM antipsychotic indicated for acute agitation unresponsive to de-escalation/benzodiazepines.'
  },
  {
    id: '25',
    recall: 'YOUNG FEMALE ON DEPAKOTE... WHAT TEST?',
    question: 'Young female starting Depakote. Mandatory labs?',
    options: [
      'hCG (Pregnancy), LFTs, CBC.',
      'TSH.',
      'Renal.',
      'Lipids.'
    ],
    correctAnswer: 0,
    rationale: 'Depakote baseline: pregnancy test, LFTs, CBC; high teratogenicity and hepatotoxicity risk. (FDA)'
  },
  {
    id: '26',
    recall: 'PT ON RISPERDAL 10 MONTHS... STARTED REGLAN... BE CAREFUL ABOUT? TD / EPS',
    question: 'Patient on Risperdal starts Reglan. High risk for:',
    options: [
      'Renal failure.',
      'Tardive Dyskinesia / EPS.',
      'Hypertension.',
      'Sedation.'
    ],
    correctAnswer: 1,
    rationale: 'Concurrent dopamine antagonists (Risperdal + Reglan) significantly increase TD/EPS risk. (FDA/Pharmacology)'
  },
  {
    id: '27',
    recall: 'SSRI AND PANTOPRAZOLE EFFECT',
    question: 'Patient on SSRI (e.g., Citalopram) starts Pantoprazole. Risk?',
    options: [
      'Hyponatremia / Increased SSRI levels.',
      'Serotonin Syndrome.',
      'Ulcers.',
      'Decreased efficacy.'
    ],
    correctAnswer: 0,
    rationale: 'PPIs inhibit SSRI metabolism (CYP2C19); both increase hyponatremia risk via SIADH. (FDA)'
  },
  {
    id: '28',
    recall: 'PT ON LITHIUM... WORRIED ABOUT? 4+ PROTEIN',
    question: 'Lithium patient has 4+ proteinuria. Assess:',
    options: [
      'Liver.',
      'Renal function.',
      'Thyroid.',
      'Heart.'
    ],
    correctAnswer: 1,
    rationale: 'Proteinuria indicates lithium-induced nephrotoxicity; assess renal function immediately.'
  },
  {
    id: '29',
    recall: 'PREGNANT WOMEN ON ZOLOFT, ACCUTANE... D/C ACCUTANE',
    question: 'Pregnant patient on Zoloft and Accutane. Priority?',
    options: [
      'Stop Zoloft.',
      'Stop Accutane.',
      'Stop both.',
      'Continue both.'
    ],
    correctAnswer: 1,
    rationale: 'Isotretinoin (Accutane) Category X: severe teratogen causing craniofacial/cardiac/CNS defects. (FDA)'
  },
  {
    id: '30',
    recall: 'PHOSPHODIESTERASE5 INHIBITORS... ABSORBED RAPIDLY',
    question: 'A 65-year-old patient with ED asks about sildenafil onset. The PMHNP should explain:',
    options: [
      'Takes 4-6 hours to work.',
      'Works within 30-60 minutes on empty stomach.',
      'Must be taken daily for 2 weeks first.',
      'Works immediately upon administration.'
    ],
    correctAnswer: 1,
    rationale: 'PDE-5 inhibitors rapidly absorbed; peak effect 30-60 minutes, delayed by food. (FDA)'
  },
  {
    id: '31',
    recall: 'DESMOPRESSIN (DDAVP)... MAKES LESS URINE',
    question: 'A child with nocturnal enuresis is prescribed desmopressin. Mechanism of action?',
    options: [
      'Increases bladder capacity.',
      'Decreases urine production by enhancing water reabsorption.',
      'Relaxes detrusor muscle.',
      'Blocks alpha receptors in bladder neck.'
    ],
    correctAnswer: 1,
    rationale: 'Desmopressin (synthetic ADH) promotes renal water reabsorption, concentrating urine and reducing volume. (FDA)'
  },
  {
    id: '32',
    recall: 'TEENAGER WITH DKA LEAVE WITHOUT PSYCH EVAL... COLLABORATE WITH ER',
    question: 'Teen with DKA wants to leave. Action?',
    options: [
      'Discharge.',
      'Collaborate with ER to assess safety/suicide risk.',
      'Call security.',
      'Restrain.'
    ],
    correctAnswer: 1,
    rationale: 'Adolescent DKA requires psychiatric evaluation; may indicate suicide attempt via insulin manipulation or eating disorder.'
  },
  {
    id: '33',
    recall: 'GIVING OFF LABEL MED TO A 10 YEAR OLD... FULL DISCLOSURE TO GUARDIAN',
    question: 'Prescribing off-label to a child requires:',
    options: [
      'FDA approval.',
      'Full disclosure/Informed consent from guardian.',
      'Ethics committee review.',
      'No special action.'
    ],
    correctAnswer: 1,
    rationale: 'Off-label prescribing requires full disclosure of risks/benefits and documented guardian consent. (FDA/Medical Ethics)'
  },
  {
    id: '34',
    recall: 'KNOW SEROTONIN SYNDROME AND NMS LABS, SYMPTOMS AND TREATMENT',
    question: 'Differentiating NMS from Serotonin Syndrome?',
    options: [
      'NMS = Rigidity; SS = Hyperreflexia/Clonus.',
      'NMS = Diarrhea.',
      'SS = High CK.',
      'NMS = Dilated pupils.'
    ],
    correctAnswer: 0,
    rationale: 'NMS: lead-pipe rigidity, bradykinesia, elevated CK; Serotonin Syndrome: hyperreflexia, clonus, mydriasis. Both present with hyperthermia and autonomic instability but differ in neuromuscular findings.'
  },
  {
    id: '35',
    recall: 'PERSON WITH EPS WILL MOST LIKELY EXPERIENCE...',
    question: 'Acute EPS increases risk for:',
    options: [
      'TD.',
      'NMS.',
      'Seizures.',
      'Stroke.'
    ],
    correctAnswer: 0,
    rationale: 'Acute EPS sensitivity predicts increased risk for developing tardive dyskinesia.'
  },
  {
    id: '36',
    recall: 'NATIVE AMERICAN PATIENT KEEPING HEALING STICK... STAFF DID NOT AGREE... TEACHES CULTURAL COMPETENCY',
    question: 'Staff conflict over a patient\'s cultural healing object. NP role?',
    options: [
      'Enforce hospital policy.',
      'Teach staff cultural competency.',
      'Transfer patient.',
      'Confiscate object.'
    ],
    correctAnswer: 1,
    rationale: 'Cultural competence education necessary; honor culturally important healing practices when safe.'
  },
  {
    id: '37',
    recall: 'HISPANIC PATIENT LOST PARENT... STOMACH ACHE... VALIDATE EXPERIENCE',
    question: 'Grieving Hispanic patient presents with somatic pain. Action?',
    options: [
      'GI referral.',
      'Validate experience/Provide culturally specific care.',
      'Dismiss symptoms.',
      'Order CT scan.'
    ],
    correctAnswer: 1,
    rationale: 'Culturally validate somatic expressions of grief; avoid premature medical workup unless red flags.'
  },
  {
    id: '38',
    recall: 'PART OF BRAIN RESPONSIBLE FOR IMPULSIVITY IN ADHD... PREFRONTAL CORTEX',
    question: 'Brain region linked to ADHD impulsivity?',
    options: [
      'Cerebellum.',
      'Prefrontal Cortex.',
      'Occipital lobe.',
      'Brainstem.'
    ],
    correctAnswer: 1,
    rationale: 'Prefrontal cortex: executive function, impulse control; structural/functional deficits found in ADHD.'
  },
  {
    id: '39',
    recall: 'EATING DISORDERS... ANOREXIA WT BMI 14.5 NEED HOSPITALIZATION',
    question: 'Admission criteria for Anorexia?',
    options: [
      'BMI < 15 / 14.5.',
      'BMI 17.',
      'Amenorrhea.',
      'Anxiety.'
    ],
    correctAnswer: 0,
    rationale: 'Anorexia hospitalization criteria: BMI <15, cardiac instability, severe electrolyte abnormalities, acute suicidality. (APA)'
  },
  {
    id: '40',
    recall: 'AUTISTIC CHILD NOT FOLLOWING INSTRUCTION, MIRROR NEURON',
    question: 'Deficits in imitation and empathy in Autism are linked to:',
    options: [
      'Mirror Neurons.',
      'Dopamine.',
      'Serotonin.',
      'Glial cells.'
    ],
    correctAnswer: 0,
    rationale: 'Mirror neuron dysfunction hypothesized to contribute to autism social/imitation deficits.'
  },
  {
    id: '41',
    recall: 'PREVENT OSTEOPOROSIS... WEIGHT BEARING EXERCISE',
    question: 'Prevention of osteoporosis involves:',
    options: [
      'Swimming.',
      'Weight-bearing exercise.',
      'Bed rest.',
      'Vitamin C.'
    ],
    correctAnswer: 1,
    rationale: 'Weight-bearing exercise (walking, resistance training) prevents osteoporosis by increasing bone density.'
  },
  {
    id: '42',
    recall: 'CLOCK DRAWING... RIGHT HEMISPHERE / PARIETAL',
    question: 'Clock drawing deficit indicates damage to:',
    options: [
      'Frontal.',
      'Right Parietal Lobe/Hemisphere.',
      'Temporal.',
      'Brainstem.'
    ],
    correctAnswer: 1,
    rationale: 'Clock drawing tests right parietal lobe visuospatial construction and executive function.'
  },
  {
    id: '43',
    recall: 'META ANALYSES... LEVELS OF EVIDENCE',
    question: 'Top of EBP hierarchy?',
    options: [
      'RCT.',
      'Meta-analysis/Systematic Review.',
      'Cohort.',
      'Opinion.'
    ],
    correctAnswer: 1,
    rationale: 'Evidence hierarchy: systematic reviews/meta-analyses highest, expert opinion lowest.'
  },
  {
    id: '44',
    recall: 'CHILD ON AMPHETAMINE DEVELOPS TICS... SWITCH TO GUANFACINE',
    question: 'Child on stimulant develops tics. Switch to:',
    options: [
      'Ritalin.',
      'Adderall.',
      'Guanfacine/Clonidine.',
      'Wellbutrin.'
    ],
    correctAnswer: 2,
    rationale: 'Stimulant-induced tics: switch to guanfacine/clonidine (alpha-2 agonists) which treat ADHD and tics.'
  },
  {
    id: '45',
    recall: 'DEPRESSED LADY MARITAL CONFLICTS... 3 TO 4 MONTHS... INTERPERSONAL THERAPY',
    question: 'Therapy for depression with marital conflict (short term)?',
    options: [
      'Psychoanalysis.',
      'IPT (Interpersonal Therapy).',
      'DBT.',
      'Exposure.'
    ],
    correctAnswer: 1,
    rationale: 'IPT: time-limited (12-16 weeks) therapy targeting interpersonal conflicts and role transitions.'
  },
  {
    id: '46',
    recall: 'YOUNG LADY CONCERNED ABOUT WEIGHT... WHICH MED? LAMICTAL',
    question: 'Mood stabilizer with low weight gain risk?',
    options: [
      'Lithium.',
      'Depakote.',
      'Zyprexa.',
      'Lamictal.'
    ],
    correctAnswer: 3,
    rationale: 'Lamictal (lamotrigine): weight-neutral mood stabilizer with minimal metabolic effects.'
  },
  {
    id: '47',
    recall: 'BRAIN PARTS - AMYGDALA',
    question: 'Brain part for fear/aggression?',
    options: [
      'Amygdala.',
      'Hippocampus.',
      'Thalamus.',
      'Cortex.'
    ],
    correctAnswer: 0,
    rationale: 'Amygdala: processes fear, aggression, emotional memory; part of limbic system.'
  },
  {
    id: '48',
    recall: '20 YEARS OLD... "CANNOT MAKE FRIEND"... IDENTITY VS ROLE CONFUSION',
    question: '20yo "Can\'t make friends." Erikson stage?',
    options: [
      'Industry vs Inferiority.',
      'Identity vs Role Confusion.',
      'Intimacy vs Isolation.',
      'Trust vs Mistrust.'
    ],
    correctAnswer: 1,
    rationale: 'Erikson\'s Identity vs Role Confusion (12-18 years): establishing sense of self, values, beliefs, and future direction. Failure results in role confusion and inability to form stable sense of identity. Though age 20 typically falls in Intimacy vs Isolation stage (18-40 years, focus on forming intimate relationships), persistent inability to make friends suggests unresolved identity confusion affecting relationship capacity. Identity formation is prerequisite for intimacy per Erikson\'s sequential developmental model. (Erikson\'s Developmental Theory)'
  },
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
    rationale: 'Nigrostriatal pathway: motor control; D2 blockade causes EPS (dystonia, akathisia, parkinsonism).'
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
  },
  {
    id: '89',
    recall: 'HUNTINGTONS',
    question: 'Genetic counseling for Huntington\'s Disease (autosomal dominant). Risk to offspring?',
    options: [
      '25%.',
      '50%.',
      '100%.',
      '0%.'
    ],
    correctAnswer: 1,
    rationale: 'Autosomal dominant inheritance: 50% risk per offspring regardless of gender.'
  },
  {
    id: '90',
    recall: 'SURGEON EDUCATE PRE OP',
    question: 'Providing preoperative education to patients is a:',
    options: [
      'Ethical obligation.',
      'Optional courtesy.',
      'Legal liability.',
      'Nursing responsibility only.'
    ],
    correctAnswer: 0,
    rationale: 'Informed consent requires provider education about risks, benefits, alternatives.'
  },
  {
    id: '91',
    recall: 'ANEMIA',
    question: 'Macrocytic anemia is most commonly caused by:',
    options: [
      'Iron deficiency.',
      'Vitamin B12 or folate deficiency.',
      'Thalassemia.',
      'Lead poisoning.'
    ],
    correctAnswer: 1,
    rationale: 'Macrocytic (large RBCs) = B12/folate deficiency; Microcytic (small RBCs) = iron deficiency.'
  },
  {
    id: '92',
    recall: 'GENDER IDENTITY REQUEST',
    question: 'Patient assigned female at birth requests to be called "John." PMHNP should:',
    options: [
      'Use legal name only.',
      'Consult parents first.',
      'Respect chosen name and pronouns.',
      'Delay until after therapy.'
    ],
    correctAnswer: 2,
    rationale: 'Gender-affirming care: respect chosen names/pronouns; reduces distress and builds therapeutic alliance.'
  },
  {
    id: '93',
    recall: 'ASIAN CULTURAL BELIEF',
    question: 'Asian patient avoids eye contact and defers decisions to family. PMHNP interprets this as:',
    options: [
      'Depression and low self-esteem.',
      'Lack of understanding.',
      'Culturally appropriate respect and collectivism.',
      'Treatment resistance.'
    ],
    correctAnswer: 2,
    rationale: 'Many Asian cultures: avoiding eye contact shows respect; collectivist decision-making is normative.'
  },
  {
    id: '94',
    recall: 'NATIVE AMERICANS SUICIDE',
    question: 'Cultural factor contributing to elevated Native American suicide rates includes:',
    options: [
      'Genetic impulsivity.',
      'Worldview of death as natural/spiritual balance plus historical trauma.',
      'Complete lack of stigma.',
      'Religious prohibition of help-seeking.'
    ],
    correctAnswer: 1,
    rationale: 'Holistic nature-based cosmology combined with historical trauma (land loss, forced assimilation) increases risk. (CDC)'
  },
  {
    id: '95',
    recall: 'CULTURAL COMPETENCE',
    question: 'When assessing culturally specific behaviors like singing rituals before sleep, first step:',
    options: [
      'Redirect to standard sleep hygiene.',
      'Assess if behavior is culture-bound syndrome or normative ritual.',
      'Discontinue ritual.',
      'Provide CBT-I without addressing culture.'
    ],
    correctAnswer: 1,
    rationale: 'Cultural assessment precedes intervention; distinguish pathology from cultural practice.'
  },
  {
    id: '96',
    recall: 'PATIENT HAS RING',
    question: 'Patient wears culturally significant ring; staff requests removal. PMHNP should:',
    options: [
      'Remove per policy.',
      'Lock in nurse station.',
      'Educate staff about cultural significance.',
      'Ask family to take home.'
    ],
    correctAnswer: 2,
    rationale: 'Respect culturally significant objects unless safety risk; education promotes cultural competence.'
  },
  {
    id: '97',
    recall: 'CHILD IS DYING',
    question: 'When a child is actively dying, PMHNP should:',
    options: [
      'Limit parental presence.',
      'Allow parents to be with child.',
      'Encourage parents to leave.',
      'Move child to another room.'
    ],
    correctAnswer: 1,
    rationale: 'Family-centered palliative care: parental presence supports grieving and closure.'
  },
  {
    id: '98',
    recall: 'INTERPRETER',
    question: 'Non-English-speaking patient presents with isolation. PMHNP should:',
    options: [
      'Allow family to interpret.',
      'Request certified interpreter.',
      'Use yes/no questions only.',
      'Observe without interview.'
    ],
    correctAnswer: 1,
    rationale: 'Certified interpreters ensure accuracy, confidentiality; family interpreters inappropriate per standards. (TJC)'
  },
  {
    id: '99',
    recall: 'HISPANIC PATIENT LOST LOVED ONE',
    question: 'Hispanic patient presents with stomachache after loss. PMHNP should:',
    options: [
      'Order abdominal imaging.',
      'Suspect malingering.',
      'Validate somatic expression of grief.',
      'Tell patient pain is unrelated.'
    ],
    correctAnswer: 2,
    rationale: 'Somatic grief expression culturally typical; assess for culture-bound syndromes (susto, ataque de nervios).'
  },
  {
    id: '100',
    recall: 'NIGERIAN TEEN SOMATIC SYMPTOMS',
    question: 'Nigerian teen with vague somatic complaints after immigration likely has:',
    options: [
      'Factitious disorder.',
      'Culture-bound syndrome.',
      'Malingering.',
      'Panic disorder.'
    ],
    correctAnswer: 1,
    rationale: 'Somatic presentations common in cultural transition; "brain fag syndrome" seen in West African contexts.'
  },
  {
    id: '101',
    recall: 'NEW PROVIDER MANY ERRORS',
    question: 'New PMHNP identifies numerous documentation errors. First step:',
    options: [
      'Mandatory teaching.',
      'Assess and evaluate errors.',
      'Report staff immediately.',
      'Discipline staff.'
    ],
    correctAnswer: 1,
    rationale: 'Quality improvement: assess → plan → implement → evaluate (PDSA cycle). (TJC)'
  },
  {
    id: '102',
    recall: 'RETROSPECTIVE AUDIT',
    question: 'Retrospective audit involves:',
    options: [
      'Reviewing current charts.',
      'Reviewing discharged patient charts against criteria.',
      'Staff interviews.',
      'Patient surveys.'
    ],
    correctAnswer: 1,
    rationale: 'Retrospective audit: post-discharge chart review comparing documentation to standards.'
  },
  {
    id: '103',
    recall: 'INTERPROFESSIONAL COLLABORATION',
    question: 'To ensure proper interprofessional coordination, PMHNP should:',
    options: [
      'Ask manager to delegate.',
      'Be actively involved and collaborate directly.',
      'Avoid involvement.',
      'Assign to senior nurse.'
    ],
    correctAnswer: 1,
    rationale: 'Interprofessional collaboration requires direct engagement, not delegation.'
  },
  {
    id: '104',
    recall: 'ANOREXIA PATIENT DIET PLAN',
    question: 'For anorexia patient needing nutrition plan, PMHNP should:',
    options: [
      'Delegate entirely to dietician.',
      'Collaborate with interdisciplinary team.',
      'Allow patient full control.',
      'Ask family to create goals.'
    ],
    correctAnswer: 1,
    rationale: 'Eating disorders require team approach: PMHNP, dietitian, therapist, medical provider. (APA)'
  },
  {
    id: '105',
    recall: 'BP 155/99 NO SYMPTOMS',
    question: 'Patient has BP 155/99 with no symptoms. PMHNP should:',
    options: [
      'Recheck in 2 weeks.',
      'Do nothing.',
      'Notify collaborating provider.',
      'Send to ER.'
    ],
    correctAnswer: 2,
    rationale: 'Stage 2 hypertension requires medical collaboration for evaluation and management. (AHA)'
  },
  {
    id: '106',
    recall: 'COLLABORATE WITH OB',
    question: 'To expand perinatal mental health services, PMHNP should:',
    options: [
      'Wait for referrals.',
      'Collaborate with OB to integrate services.',
      'Send brochures only.',
      'Avoid collaboration.'
    ],
    correctAnswer: 1,
    rationale: 'Integrated care models improve perinatal mental health outcomes and access. (SAMHSA)'
  },
  {
    id: '107',
    recall: 'OUD DISCHARGE FAX LABS',
    question: 'Labs return after patient with OUD discharged to rehab. PMHNP action:',
    options: [
      'Hand to patient.',
      'Discard.',
      'Fax to rehab facility with consent.',
      'Wait for next visit.'
    ],
    correctAnswer: 2,
    rationale: 'Continuity of care requires sharing results with receiving facility per HIPAA-compliant process.'
  },
  {
    id: '108',
    recall: 'SAFETY FIRST',
    question: 'When asked what to do FIRST in crisis, PMHNP priority:',
    options: [
      'Educate.',
      'Therapeutic techniques.',
      'Assess safety.',
      'Refer out.'
    ],
    correctAnswer: 2,
    rationale: 'Safety assessment always first: suicide/homicide risk, medical stability, abuse/neglect.'
  },
  {
    id: '109',
    recall: 'ANTIDEPRESSANT OVERDOSE WRIST CUT',
    question: 'Patient overdosed and has wrist lacerations. First action:',
    options: [
      'Psychiatric interview.',
      'Explore suicide reasons.',
      'Assess airway, breathing, circulation, and bleeding.',
      'Call security.'
    ],
    correctAnswer: 2,
    rationale: 'Medical stabilization precedes psychiatric evaluation: ABC assessment, stop bleeding, toxicology.'
  },
  {
    id: '110',
    recall: '15 YEAR OLD RAPED',
    question: 'A 15-year-old reports rape. First action:',
    options: [
      'Interview mother alone.',
      'Interview both together.',
      'Interview patient privately.',
      'Ask mother for details.'
    ],
    correctAnswer: 2,
    rationale: 'Adolescent confidentiality and trauma-informed care: private interview, assess immediate safety, evidence preservation. (CDC)'
  },
  {
    id: '111',
    recall: 'INTERVIEW IN PRIVATE BUT ACCESSIBLE',
    question: 'Where should PMHNP interview potentially aggressive patient?',
    options: [
      'Locked room.',
      'Fully isolated area.',
      'Private room near staff with clear exit.',
      'Group setting.'
    ],
    correctAnswer: 2,
    rationale: 'Safety protocol: privacy with proximity to help, unobstructed exit, remove potential weapons.'
  },
  {
    id: '112',
    recall: 'PATIENT PLANS TO BURN GROUP HOME',
    question: 'Patient plans to burn down group home. PMHNP should:',
    options: [
      'Explore delusion.',
      'Contract for safety.',
      'Notify staff and law enforcement.',
      'Wait for follow-up.'
    ],
    correctAnswer: 2,
    rationale: 'Duty to protect: imminent threat to identifiable victims requires breaking confidentiality (Tarasoff).'
  },
  {
    id: '113',
    recall: '3 YEAR OLD TOUCHES BREASTS MASTURBATES',
    question: '3-year-old masturbates and touches women\'s breasts. Assessment:',
    options: [
      'Sexual abuse.',
      'Trauma indicator.',
      'Age-appropriate exploration.',
      'Conduct disorder.'
    ],
    correctAnswer: 2,
    rationale: 'Ages 2-5: normal curiosity about bodies, self-soothing; concerning if excessive, public, or sexualized acts.'
  },
  {
    id: '114',
    recall: '12 YEAR OLD ISOLATE FAILING SCHOOL',
    question: '12-year-old struggling socially and academically is in which Erikson stage?',
    options: [
      'Autonomy vs Shame.',
      'Industry vs Inferiority.',
      'Identity vs Role Confusion.',
      'Initiative vs Guilt.'
    ],
    correctAnswer: 1,
    rationale: 'Industry vs Inferiority (6-12 years): developing competence; failure leads to inadequacy feelings.'
  },
  {
    id: '115',
    recall: 'CN FOR MASTICATION',
    question: 'Which cranial nerve controls mastication (chewing)?',
    options: [
      'CN III (Oculomotor).',
      'CN V (Trigeminal).',
      'CN VII (Facial).',
      'CN IX (Glossopharyngeal).'
    ],
    correctAnswer: 1,
    rationale: 'CN V: motor to muscles of mastication; sensory to face.'
  },
  {
    id: '116',
    recall: 'CN FOR PUFFING CHEEKS',
    question: 'Which cranial nerve enables puffing out cheeks?',
    options: [
      'CN V.',
      'CN VII (Facial).',
      'CN IX.',
      'CN XII (Hypoglossal).'
    ],
    correctAnswer: 1,
    rationale: 'CN VII: controls facial expression muscles including buccinator (cheek puffing).'
  },
  {
    id: '117',
    recall: 'SCALES',
    question: 'Patient: HAM-D=28, PHQ-9=22, COWS=13, GAD-7=3. Interpretation?',
    options: [
      'Mild depression, mild withdrawal, severe anxiety.',
      'Severe depression, moderate opioid withdrawal, minimal anxiety.',
      'Minimal depression, severe withdrawal, severe anxiety.',
      'Moderate depression, moderate anxiety.'
    ],
    correctAnswer: 1,
    rationale: 'HAM-D ≥24=severe; PHQ-9 ≥20=severe; COWS 13=moderate withdrawal; GAD-7 <5=minimal anxiety. Know cutoffs: PHQ-9 (5,10,15,20), GAD-7 (5,10,15), COWS (5-12=mild, 13-24=moderate, 25-36=severe), HAM-D (8-13=mild, 14-18=moderate, 19-22=severe, ≥23=very severe).'
  },
  {
    id: '118',
    recall: '11 YEAR OLD SMOKING',
    question: '11-year-old started smoking. Most appropriate intervention?',
    options: [
      'Ignore; minimal long-term effects.',
      'Provide developmentally appropriate education on health risks.',
      'Refer to inpatient substance treatment.',
      'Tell parents to punish.'
    ],
    correctAnswer: 1,
    rationale: 'Age-appropriate health education more effective than punishment for early substance experimentation.'
  },
  {
    id: '119',
    recall: 'REGLAN DECREASES ABSORPTION',
    question: 'Patient on metoclopramide reports antipsychotic "not working." Cause?',
    options: [
      'Reglan increases dopamine.',
      'Reglan accelerates gastric emptying, decreasing absorption time.',
      'Reglan blocks liver metabolism.',
      'Reglan causes serotonin blockade.'
    ],
    correctAnswer: 1,
    rationale: 'Metoclopramide increases GI motility, reducing oral medication absorption time and bioavailability. (FDA)'
  },
  {
    id: '120',
    recall: 'REGLAN EPS',
    question: 'Metoclopramide (Reglan) may cause which acute side effect?',
    options: [
      'Hyperprolactinemia only.',
      'Extrapyramidal symptoms.',
      'Weight loss.',
      'Hypersomnia.'
    ],
    correctAnswer: 1,
    rationale: 'Metoclopramide: dopamine antagonist causing acute EPS (dystonia, akathisia) and chronic TD. (FDA)'
  },
  {
    id: '121',
    recall: 'JUSTICE',
    question: 'Which ethical principle involves fairness and equitable resource distribution?',
    options: [
      'Autonomy.',
      'Beneficence.',
      'Justice.',
      'Fidelity.'
    ],
    correctAnswer: 2,
    rationale: 'Justice: fairness, equal treatment, equitable access regardless of ability to pay. (Belmont Report)'
  },
  {
    id: '122',
    recall: 'AMYGDALA',
    question: 'Brain structure most associated with emotional triggers and smoking relapse cues:',
    options: [
      'Hippocampus.',
      'Amygdala.',
      'Cerebellum.',
      'Pons.'
    ],
    correctAnswer: 1,
    rationale: 'Amygdala: processes emotional memory, fear conditioning, addiction cue reactivity.'
  },
  {
    id: '123',
    recall: 'TOURETTE NEUROTRANSMITTER',
    question: 'Tourette syndrome most strongly linked to dysregulation in which neurotransmitter?',
    options: [
      'GABA.',
      'Dopamine.',
      'Glutamate.',
      'Serotonin.'
    ],
    correctAnswer: 1,
    rationale: 'Excess dopaminergic activity in basal ganglia contributes to tics; D2 antagonists reduce symptoms.'
  },
  {
    id: '124',
    recall: 'ANXIETY LIMBIC SYSTEM',
    question: 'Which brain structure plays major role in anxiety via memory and contextual fear?',
    options: [
      'Thalamus.',
      'Hippocampus.',
      'Medulla.',
      'Basal ganglia.'
    ],
    correctAnswer: 1,
    rationale: 'Hippocampus: stores fear-related memories and context; amygdala processes immediate fear response.'
  },
  {
    id: '125',
    recall: 'LEWY BODY DEMENTIA',
    question: 'Characteristic symptom of Lewy body dementia?',
    options: [
      'Hypersexuality.',
      'Visual hallucinations.',
      'Word-finding difficulty only.',
      'Enhanced executive function.'
    ],
    correctAnswer: 1,
    rationale: 'Lewy body dementia: visual hallucinations, fluctuating cognition, parkinsonism; extreme antipsychotic sensitivity. (DSM-5-TR)'
  },
  {
    id: '126',
    recall: 'HOMICIDAL IDEATION RISK',
    question: 'Condition with highest risk for homicidal behavior?',
    options: [
      'Borderline personality disorder.',
      'Major depression.',
      'Substance use disorder.',
      'Generalized anxiety.'
    ],
    correctAnswer: 2,
    rationale: 'Substance intoxication: #1 risk factor for violence; schizophrenia #2 (especially with command hallucinations).'
  },
  {
    id: '127',
    recall: 'ANOREXIC BMI 14 ADMIT',
    question: 'Patient with anorexia and BMI 14. Priority action?',
    options: [
      'Start outpatient therapy.',
      'Nutrition class.',
      'Admit for medical stabilization.',
      'Weekly therapy.'
    ],
    correctAnswer: 2,
    rationale: 'BMI <15, cardiac instability, or severe electrolyte abnormalities require inpatient admission. (APA)'
  },
  {
    id: '128',
    recall: 'ASSAULT PATIENT SAFETY',
    question: 'Patient reports recent assault. PMHNP should FIRST:',
    options: [
      'Explore sexual history.',
      'Ensure immediate safety and provide reassurance.',
      'Begin trauma-focused CBT.',
      'Ask for full assault description.'
    ],
    correctAnswer: 1,
    rationale: 'Trauma-informed care: safety first, then evidence preservation, medical care, crisis intervention. (SAMHSA)'
  },
  {
    id: '129',
    recall: 'DEPAKOTE ABDOMINAL PAIN',
    question: 'Patient on Depakote reports abdominal pain. Most important lab?',
    options: [
      'HCG.',
      'Liver function tests.',
      'CBC.',
      'Creatine kinase.'
    ],
    correctAnswer: 1,
    rationale: 'Valproic acid: hepatotoxicity risk; abdominal pain requires urgent LFT assessment. (FDA)'
  },
  {
    id: '130',
    recall: 'LITHIUM TOXICITY',
    question: 'Patient lithium level returns 2.1 mEq/L. First action?',
    options: [
      'Reduce dose slightly.',
      'Increase fluid restriction.',
      'Stop lithium immediately.',
      'Order psychotherapy.'
    ],
    correctAnswer: 2,
    rationale: 'Lithium >1.5 mEq/L = toxicity; discontinue, hydrate, monitor renal function, consider hemodialysis. (FDA)'
  },
  {
    id: '131',
    recall: 'AGRANULOCYTOSIS',
    question: 'Patient has sore mouth, fever, malaise. Most likely medication?',
    options: [
      'Aripiprazole.',
      'Olanzapine.',
      'Clozapine.',
      'Ziprasidone.'
    ],
    correctAnswer: 2,
    rationale: 'Clozapine: agranulocytosis risk (1-2%); presents with oral ulcers, fever, infection; requires ANC monitoring. (FDA)'
  },
  {
    id: '132',
    recall: 'THOUGHT CONTENT',
    question: 'Which MSE category includes suicidal ideation, homicidal ideation, paranoia, and delusions?',
    options: [
      'Appearance.',
      'Cognition.',
      'Thought content.',
      'Thought process.'
    ],
    correctAnswer: 2,
    rationale: 'Thought content: "what" patient thinks (SI/HI, delusions, obsessions); process: "how" they think.'
  },
  {
    id: '133',
    recall: 'THOUGHT PROCESS',
    question: 'Which MSE domain includes tangentiality, circumstantiality, flight of ideas, and perseveration?',
    options: [
      'Thought content.',
      'Thought process.',
      'Judgment.',
      'Insight.'
    ],
    correctAnswer: 1,
    rationale: 'Thought process: form/organization of thinking (tangential, circumstantial, loose, blocked).'
  },
  {
    id: '134',
    recall: 'CHILD MASTURBATING',
    question: 'Child masturbates frequently with no distress or trauma indicators. Assessment?',
    options: [
      'Sexual abuse.',
      'Normal phallic stage development.',
      'Conduct disorder.',
      'Oppositional behavior.'
    ],
    correctAnswer: 1,
    rationale: 'Ages 3-6: Freud phallic stage; normal genital curiosity. Concerning if excessive, coercive, painful, or trauma signs present.'
  },
  {
    id: '135',
    recall: 'FORMAL OPERATIONAL STAGE',
    question: 'Child in Piaget formal operational stage can BEST complete which task?',
    options: [
      'Sorting shapes by color.',
      'Pretend play with dolls.',
      'Understanding conservation of volume.',
      'Designing science experiment with hypothesis testing.'
    ],
    correctAnswer: 3,
    rationale: 'Formal operational (age 12+): abstract reasoning, hypothetical thinking, scientific problem-solving.'
  },
  {
    id: '136',
    recall: 'FRONTAL LOBE PERSONALITY',
    question: 'Damage to frontal lobe most likely causes disturbances in:',
    options: [
      'Visual processing.',
      'Personality and behavior regulation.',
      'Heart rate and breathing.',
      'Sensory discrimination.'
    ],
    correctAnswer: 1,
    rationale: 'Frontal lobe: personality, impulse control, social behavior, planning. Damage causes disinhibition, apathy, personality changes.'
  },
  {
    id: '137',
    recall: 'CEREBELLUM',
    question: 'Damage to cerebellum most likely causes:',
    options: [
      'Impaired judgment and impulsivity.',
      'Ataxia and impaired coordination.',
      'Visual field deficits.',
      'Aphasia.'
    ],
    correctAnswer: 1,
    rationale: 'Cerebellum: balance, motor coordination, gait. Damage causes ataxia, tremor, wide-based gait.'
  },
  {
    id: '138',
    recall: 'IV ATIVAN VS IM',
    question: 'Highly anxious, tachycardic patient with elevated BP in ER. Most appropriate intervention?',
    options: [
      'IM Ativan.',
      'IV Ativan.',
      'Oral Ativan.',
      'Wait and reassess.'
    ],
    correctAnswer: 1,
    rationale: 'IV lorazepam: fastest onset, allows titration for rapid stabilization in autonomic hyperarousal. (FDA)'
  },
  {
    id: '139',
    recall: 'FIBROMYALGIA MEDICATION',
    question: 'Most appropriate medication class for fibromyalgia?',
    options: [
      'Benzodiazepines.',
      'Opioids.',
      'Tricyclic antidepressants.',
      'Antipsychotics.'
    ],
    correctAnswer: 2,
    rationale: 'TCAs (amitriptyline), SNRIs (duloxetine), gabapentinoids evidence-based for fibromyalgia. Avoid benzos/opioids.'
  },
  {
    id: '140',
    recall: 'BRIEF SUPPORTIVE THERAPY',
    question: 'Patient in acute crisis after job loss with severe anxiety. Best immediate approach?',
    options: [
      'Long-term psychodynamic therapy.',
      'Brief supportive therapy.',
      'Exposure therapy.',
      'Interpersonal psychotherapy.'
    ],
    correctAnswer: 1,
    rationale: 'Crisis intervention: stabilization, reassurance, immediate coping support, not long-term exploration.'
  },
  {
    id: '141',
    recall: 'ANTIPSYCHOTIC MONITORING',
    question: 'Essential monitoring for patient on atypical antipsychotics?',
    options: [
      'TSH and B12.',
      'Lipid panel, fasting glucose/A1C, and weight.',
      'CK and prolactin only.',
      'CBC only.'
    ],
    correctAnswer: 1,
    rationale: 'Metabolic monitoring: baseline, 3 months, then annually: weight, BMI, waist, glucose, lipids. (APA)'
  },
  {
    id: '142',
    recall: 'TRENDELENBURG SIGN',
    question: 'Patient demonstrates positive Trendelenburg sign during gait. PMHNP should:',
    options: [
      'Prescribe benzodiazepine.',
      'Reassure patient it is benign.',
      'Refer to orthopedics or physical therapy.',
      'Order head CT.'
    ],
    correctAnswer: 2,
    rationale: 'Trendelenburg gait: gluteus medius weakness/hip abductor dysfunction; requires orthopedic/rehab evaluation.'
  },
  {
    id: '143',
    recall: 'CHILD DISCLOSURE',
    question: 'Child discloses cousin "plays with her in this way." PMHNP first action?',
    options: [
      'Ignore unless physical injury.',
      'Explore with cousin present.',
      'Involve parent and assess for possible abuse.',
      'Tell child to avoid cousin.'
    ],
    correctAnswer: 2,
    rationale: 'Unclear sexualized interaction: parental involvement, safety assessment, possible mandated reporting.'
  },
  {
    id: '144',
    recall: 'SODOMIZED CHILD',
    question: 'Child reports being sodomized by brother. Priority action?',
    options: [
      'Encourage family mediation.',
      'Schedule family meeting with both.',
      'Ensure child not left alone with brother and initiate mandated reporting.',
      'Ask brother to apologize.'
    ],
    correctAnswer: 2,
    rationale: 'Child sexual abuse: immediate safety, separation from perpetrator, mandated reporting. (CDC)'
  },
  {
    id: '145',
    recall: 'SET LIMITS',
    question: 'Patient becomes verbally aggressive, disrespectful, lashing out. Most appropriate intervention?',
    options: [
      'Ignore behavior.',
      'Confront angrily.',
      'Set clear behavioral limits.',
      'Discharge immediately.'
    ],
    correctAnswer: 2,
    rationale: 'Limit-setting maintains safety, structure, therapeutic boundaries during escalation.'
  },
  {
    id: '146',
    recall: 'THERAPEUTIC COMMUNICATION',
    question: 'Therapeutic technique: "Did I say something to upset you?"',
    options: [
      'Giving approval.',
      'Confrontation.',
      'Seeking clarification.',
      'Minimizing.'
    ],
    correctAnswer: 2,
    rationale: 'Clarification explores feelings/reactions without judgment; validates patient experience.'
  },
  {
    id: '147',
    recall: 'ACT VS RECOVERY MODEL',
    question: 'Statement correctly differentiating ACT from Recovery Model?',
    options: [
      'ACT focuses on hope; Recovery focuses on case management.',
      'Recovery stresses integrated services; ACT emphasizes self-actualization.',
      'ACT is integrated multidisciplinary service; Recovery emphasizes hope, purpose, empowerment.',
      'Both use identical principles.'
    ],
    correctAnswer: 2,
    rationale: 'ACT: intensive, integrated, community-based services. Recovery: hope, empowerment, self-direction, meaning. (SAMHSA)'
  },
  {
    id: '148',
    recall: 'SCHIZOPHRENIFORM TRANSITION',
    question: 'Schizophreniform patient showing persistent symptoms suggesting schizophrenia transition. Next step?',
    options: [
      'Wait another month.',
      'Refer to mental health social worker for case management.',
      'Enroll in group exercise only.',
      'Discontinue all treatment.'
    ],
    correctAnswer: 1,
    rationale: 'Early coordinated specialty care: case management, psychoeducation, social support improve outcomes.'
  },
  {
    id: '149',
    recall: 'ASD VS ADJUSTMENT DISORDER',
    question: 'Statement distinguishing acute stress disorder from adjustment disorder?',
    options: [
      'ASD symptoms last ≥6 months.',
      'Adjustment disorder requires trauma.',
      'ASD occurs after trauma, lasts 3 days-1 month; adjustment follows stressor, lasts ≤6 months.',
      'Adjustment includes dissociation; ASD never does.'
    ],
    correctAnswer: 2,
    rationale: 'ASD: trauma-based, 3 days to 1 month. Adjustment: non-traumatic stressor, within 3 months, ≤6 months duration. (DSM-5-TR)'
  },
  {
    id: '150',
    recall: 'PARKINSON LIKE SYMPTOMS',
    question: 'Patient on antipsychotics develops Parkinson-like symptoms. Mechanism?',
    options: [
      'Excess serotonin.',
      'Dopamine depletion due to D2 blockade.',
      'Excess acetylcholine.',
      'Glutamate deficiency.'
    ],
    correctAnswer: 1,
    rationale: 'Antipsychotics block D2 receptors causing relative dopamine depletion; treat with anticholinergics (benztropine). (FDA)'
  },
  {
    id: '151',
    recall: 'PCP FALSE POSITIVE',
    question: 'UDS positive for PCP but patient denies use. Which medication causes false positive?',
    options: [
      'Zoloft.',
      'Effexor (venlafaxine).',
      'Lithium.',
      'Lexapro.'
    ],
    correctAnswer: 1,
    rationale: 'Venlafaxine/metabolite ODV triggers false PCP immunoassays. Also: bupropion→amphetamines, trazodone→amphetamines.'
  },
  {
    id: '152',
    recall: 'UNILATERAL WEAKNESS',
    question: 'Unilateral weakness with negative stroke workup. Brain region most associated?',
    options: [
      'Cerebellum.',
      'Motor cortex (frontal lobe).',
      'Occipital lobe.',
      'Hippocampus.'
    ],
    correctAnswer: 1,
    rationale: 'Unilateral weakness: contralateral motor cortex involvement (primary motor strip, frontal lobe).'
  },
  {
    id: '153',
    recall: '2 YEAR OLD LEAD',
    question: '2-year-old recently moved, presents with irritability. Most appropriate first step?',
    options: [
      'Begin psychotherapy.',
      'Assess serum lead levels.',
      'Start stimulant medication.',
      'Refer for autism testing.'
    ],
    correctAnswer: 1,
    rationale: 'Behavior changes + recent move: possible older housing lead exposure causing irritability, developmental delay. (CDC)'
  },
  {
    id: '154',
    recall: 'AUTISM 22 MONTH OLD',
    question: '22-month-old: no speech, avoids eye contact, no smile, lines up toys. Most likely diagnosis?',
    options: [
      'Childhood language disorder.',
      'Autism spectrum disorder.',
      'Intellectual disability.',
      'Reactive attachment disorder.'
    ],
    correctAnswer: 1,
    rationale: 'Early ASD signs: no social smile, poor eye contact, no joint attention, repetitive lining-up behavior. (DSM-5-TR)'
  },
  {
    id: '155',
    recall: 'LITHIUM INDOCIN LAMICTAL',
    question: 'Patient on lithium and lamotrigine starts indomethacin. PMHNP concern?',
    options: [
      'Lamictal toxicity.',
      'Lithium toxicity.',
      'Rash on chest.',
      'Nausea only.'
    ],
    correctAnswer: 1,
    rationale: 'NSAIDs reduce renal lithium clearance causing dangerous toxicity; avoid combination. (FDA)'
  },
  {
    id: '156',
    recall: 'ZIMBABWE THINKING TOO MUCH',
    question: 'Zimbabwean patient reports "thinking too much." Most appropriate interpretation?',
    options: [
      'Delusions of thought broadcasting.',
      'Cognitive decline.',
      'Anxiety or stress-related condition.',
      'Manic flight of ideas.'
    ],
    correctAnswer: 2,
    rationale: 'African cultural idiom: "thinking too much" describes anxiety, worry, somatic stress; not psychosis.'
  },
  {
    id: '157',
    recall: 'ORBITOFRONTAL IMPULSIVITY',
    question: 'Impaired impulse control most associated with dysfunction in:',
    options: [
      'Occipital lobe.',
      'Orbitofrontal cortex.',
      'Hippocampus.',
      'Medulla.'
    ],
    correctAnswer: 1,
    rationale: 'Orbitofrontal cortex: inhibition, decision-making, social behavior. Damage causes impulsivity.'
  },
  {
    id: '158',
    recall: 'CLOCK DRAWING EXECUTIVE',
    question: 'Clock-drawing test impairment most associated with:',
    options: [
      'Temporal lobe.',
      'Dorsolateral prefrontal cortex.',
      'Brainstem.',
      'Occipital cortex.'
    ],
    correctAnswer: 1,
    rationale: 'Clock-drawing tests executive function (planning, organization): dorsolateral prefrontal cortex.'
  },
  {
    id: '159',
    recall: 'ATIVAN THEN GEODON',
    question: 'Severely agitated patient received Ativan 2mg with no improvement. Next step?',
    options: [
      'Repeat Ativan 2mg orally.',
      'Provide supportive therapy.',
      'Administer IM ziprasidone (Geodon).',
      'Discharge patient.'
    ],
    correctAnswer: 2,
    rationale: 'Benzodiazepine failure: IM atypical antipsychotic (Geodon, Zyprexa) appropriate. Avoid IM Zyprexa+benzo combo. (FDA)'
  },
  {
    id: '160',
    recall: 'MAOI WASHOUT',
    question: 'How long to wait after stopping MAOI before initiating SSRI?',
    options: [
      '3 days.',
      '1 week.',
      '2 weeks.',
      '6 weeks.'
    ],
    correctAnswer: 2,
    rationale: 'MAOI washout: 14 days prevents serotonin syndrome. Fluoxetine requires 5-6 weeks due to long half-life. (FDA)'
  },
  {
    id: '161',
    recall: 'GENDER DYSPHORIA ADOLESCENT',
    question: '15-year-old expresses gender dysphoria, asks not to tell parents. Best response?',
    options: [
      'Inform parents immediately.',
      'Respect confidentiality and explore feelings.',
      'Tell her she cannot choose until adulthood.',
      'Ask parents to be present.'
    ],
    correctAnswer: 1,
    rationale: 'Adolescent confidentiality protected unless safety risk; gender identity discussion confidential. Gender-affirming care.'
  },
  {
    id: '162',
    recall: 'ENCOPRESIS',
    question: 'Child presents with encopresis. First step?',
    options: [
      'Punish child for accidents.',
      'Start stimulant laxatives immediately.',
      'Assess parent understanding of condition.',
      'Refer for behavioral therapy only.'
    ],
    correctAnswer: 2,
    rationale: 'Parents often misunderstand encopresis; education and knowledge assessment required before intervention.'
  },
  {
    id: '163',
    recall: 'PTSD CORE SYMPTOMS',
    question: 'Core symptom cluster of PTSD?',
    options: [
      'Euphoria.',
      'Intrusive memories and nightmares.',
      'Grandiosity.',
      'Elevated libido.'
    ],
    correctAnswer: 1,
    rationale: 'PTSD clusters: intrusion (flashbacks, nightmares), avoidance, negative mood/cognition, hyperarousal. (DSM-5-TR)'
  },
  {
    id: '164',
    recall: 'BIPOLAR MANIA',
    question: 'Patient: decreased sleep, pressured speech, elevated mood, impulsive spending. Diagnosis?',
    options: [
      'Generalized anxiety disorder.',
      'Bipolar I disorder, manic episode.',
      'Schizoid personality disorder.',
      'Major depressive disorder.'
    ],
    correctAnswer: 1,
    rationale: 'Mania hallmarks: elevated mood, decreased need for sleep, pressured speech, impulsive/risky behavior. (DSM-5-TR)'
  },
  {
    id: '165',
    recall: 'AUTONOMY',
    question: 'Patient states "No one ever asks me what I want." Which ethical principle?',
    options: [
      'Justice.',
      'Autonomy.',
      'Nonmaleficence.',
      'Fidelity.'
    ],
    correctAnswer: 1,
    rationale: 'Autonomy: patient participation in decision-making, respect for preferences, informed consent.'
  },
  {
    id: '166',
    recall: 'AUTISM CRITERIA',
    question: 'DSM-5 criteria for Autism Spectrum Disorder?',
    options: [
      'Delusions, hallucinations, disorganized speech.',
      'Social communication deficits AND restricted/repetitive behaviors.',
      'Memory loss and executive dysfunction.',
      'Motor tics and vocal tics.'
    ],
    correctAnswer: 1,
    rationale: 'ASD requires TWO domains: (1) social communication deficits AND (2) restricted/repetitive behaviors. (DSM-5-TR)'
  },
  {
    id: '167',
    recall: 'BULIMIA VS ANOREXIA',
    question: 'Statement differentiating bulimia from anorexia?',
    options: [
      'Bulimia includes binge eating without compensatory behaviors.',
      'Anorexia patients maintain normal weight.',
      'Bulimia: normal/overweight BMI; anorexia: significantly low weight.',
      'Anorexia involves binge eating exclusively.'
    ],
    correctAnswer: 2,
    rationale: 'Key: anorexia=underweight; bulimia=normal/overweight; binge eating disorder=bingeing without compensation. (DSM-5-TR)'
  },
  {
    id: '168',
    recall: 'BRAIN CHANGES THROUGH ADOLESCENCE',
    question: 'Which neurodevelopmental process is MOST characteristic of adolescence?',
    options: [
      'Rapid hippocampal growth.',
      'Increased cerebellar myelination only.',
      'Synaptic pruning of unused neural connections.',
      'Complete frontal lobe maturation.'
    ],
    correctAnswer: 2,
    rationale: 'Adolescence: synaptic pruning increases neural efficiency; frontal lobe matures by ~age 25.'
  },
  {
    id: '169',
    recall: '77-YEAR-OLD REFLECTING ON LIFE ACHIEVEMENTS AND REGRETS',
    question: 'A 77-year-old reflecting on life achievements and regrets is in which Erikson stage?',
    options: [
      'Industry vs Inferiority.',
      'Autonomy vs Shame.',
      'Integrity vs Despair.',
      'Initiative vs Guilt.'
    ],
    correctAnswer: 2,
    rationale: 'Integrity vs Despair (65+ years): life review forming sense of fulfillment or regret. (Erikson Developmental Theory)'
  },
  {
    id: '170',
    recall: 'BOWEN FAMILY THERAPY',
    question: 'In Bowen Family Systems Therapy, self-differentiation refers to:',
    options: [
      'Maintaining rigid emotional boundaries.',
      'Separating one\'s emotional functioning from the family system.',
      'Avoiding communication.',
      'Punishing maladaptive behaviors.'
    ],
    correctAnswer: 1,
    rationale: 'Self-differentiation: maintaining identity while emotionally connected to family system.'
  },
  {
    id: '171',
    recall: 'THERAPY FOCUS',
    question: 'Humanistic therapy focuses primarily on:',
    options: [
      'Insight through unconscious interpretation.',
      'Challenging cognitive distortions.',
      'Self-growth, self-actualization, and unconditional positive regard.',
      'Behavioral conditioning.'
    ],
    correctAnswer: 2,
    rationale: 'Humanistic therapy: self-actualization, unconditional positive regard, client-centered growth.'
  },
  {
    id: '172',
    recall: 'THERAPY MEANING AND RESPONSIBILITY',
    question: 'Which statement best describes existential therapy?',
    options: [
      'It focuses on behavioral reinforcement and punishment.',
      'It emphasizes meaning-making, freedom, responsibility, and facing existential anxiety.',
      'It analyzes unconscious conflicts.',
      'It focuses solely on skills training.'
    ],
    correctAnswer: 1,
    rationale: 'Existential therapy: meaning-making, freedom, responsibility, confronting existential anxiety.'
  },
  {
    id: '173',
    recall: 'FAMILY THERAPY TECHNIQUE',
    question: 'Structural family therapy uses which technique to understand relational patterns?',
    options: [
      'Exposure hierarchy.',
      'Thought logs.',
      'Family mapping and genograms.',
      'Free association.'
    ],
    correctAnswer: 2,
    rationale: 'Structural therapy: maps hierarchy, boundaries, subsystems, alliances via genograms.'
  },
  {
    id: '174',
    recall: 'TOOL FOR DELIRIUM ASSESSMENT',
    question: 'Which tool is commonly used to assess delirium in older adults?',
    options: [
      'MMSE.',
      'CAM (Confusion Assessment Method).',
      'MoCA.',
      'GAD-7.'
    ],
    correctAnswer: 1,
    rationale: 'CAM: acute onset, inattention, disorganized thinking, altered consciousness assess delirium.'
  },
  {
    id: '175',
    recall: '8-YEAR-OLD FUNCTIONAL DIFFICULTY IDENTIFY AND RECALL OBJECTS',
    question: 'An 8-year-old with functional difficulty is asked to identify objects and recall them later. This test primarily assesses:',
    options: [
      'Judgment.',
      'Executive functioning.',
      'Ability to learn and retain new information.',
      'Social reciprocity.'
    ],
    correctAnswer: 2,
    rationale: 'Immediate + delayed recall tests new learning and short-term memory retention.'
  },
  {
    id: '176',
    recall: 'PATIENT RIGIDITY FEVER CONFUSION AFTER ANTIPSYCHOTIC',
    question: 'A patient presents with rigidity, fever, autonomic instability, and confusion after antipsychotic use. Which labs support NMS diagnosis?',
    options: [
      'Low potassium and high glucose.',
      'Increased CPK and WBC.',
      'Elevated bilirubin and AST/ALT.',
      'Decreased hemoglobin and hematocrit.'
    ],
    correctAnswer: 1,
    rationale: 'NMS: elevated CPK (rhabdomyolysis) and WBC (leukocytosis); plus fever, rigidity, autonomic instability.'
  },
  {
    id: '177',
    recall: 'MEDICATION FOR OPIOID WITHDRAWAL MANAGEMENT',
    question: 'Which medication is FDA-approved for opioid withdrawal management?',
    options: [
      'Methadone only.',
      'Naltrexone.',
      'Suboxone (buprenorphine/naloxone).',
      'Naloxone alone.'
    ],
    correctAnswer: 2,
    rationale: 'Buprenorphine/naloxone (Suboxone): FDA-approved for opioid withdrawal and maintenance. (FDA)'
  },
  {
    id: '178',
    recall: 'ADOLESCENT INCREASED RISK-TAKING BEHAVIOR',
    question: 'Which brain process contributes to adolescents\' increased risk-taking behavior?',
    options: [
      'Fully mature frontal cortex.',
      'Synaptic pruning outpacing frontal lobe maturity.',
      'Reduced dopamine receptors.',
      'Excess serotonin production.'
    ],
    correctAnswer: 1,
    rationale: 'Limbic system matures faster than prefrontal cortex; pruning increases efficiency but creates imbalance.'
  },
  {
    id: '179',
    recall: '14-YEAR-OLD MALE BREAST ENLARGEMENT',
    question: 'A 14-year-old boy presents with breast enlargement. What is the MOST likely explanation?',
    options: [
      'Klinefelter syndrome.',
      'Normal pubertal gynecomastia.',
      'Hyperprolactinemia.',
      'Breast cancer.'
    ],
    correctAnswer: 1,
    rationale: 'Pubertal gynecomastia affects up to 65% of adolescent males; self-resolves in 6-24 months.'
  },
  {
    id: '180',
    recall: 'MACROCYTIC ANEMIA WITH NEUROPATHY',
    question: 'Which deficiency causes macrocytic anemia with neuropathy?',
    options: [
      'Iron deficiency.',
      'Vitamin B12 deficiency.',
      'Vitamin C deficiency.',
      'Calcium deficiency.'
    ],
    correctAnswer: 1,
    rationale: 'B12 deficiency causes macrocytosis with neuropathy; folate causes macrocytosis without neuropathy.'
  },
  {
    id: '181',
    recall: 'DEMENTIA TYPE COMPARISON',
    question: 'Which finding is MOST characteristic of Alzheimer\'s dementia rather than Lewy body dementia?',
    options: [
      'Prominent visual hallucinations early in the illness.',
      'Parkinsonian features before cognitive decline.',
      'Gradual memory impairment as the primary symptom.',
      'Severe fluctuations in attention.'
    ],
    correctAnswer: 2,
    rationale: 'Alzheimer\'s: memory-first presentation. Lewy body: hallucinations, fluctuation, parkinsonism. (DSM-5-TR)'
  },
  {
    id: '182',
    recall: 'ANOREXIA CARDIAC ASSESSMENT',
    question: 'A patient with anorexia nervosa presents with BMI 14. In addition to labs, what cardiac test is MOST essential?',
    options: [
      'Stress test.',
      'EKG/ECG.',
      'Echocardiogram.',
      'Holter monitor.'
    ],
    correctAnswer: 1,
    rationale: 'Severe malnutrition increases QT prolongation risk; hypokalemia can cause sudden cardiac death. (APA)'
  },
  {
    id: '183',
    recall: 'PATIENT FATIGUE WEIGHT GAIN COLD INTOLERANCE CONSTIPATION',
    question: 'A patient presents with fatigue, weight gain, cold intolerance, and constipation. Which lab should the PMHNP order FIRST?',
    options: [
      'T3 level.',
      'TSH level.',
      'Prolactin level.',
      'Cortisol level.'
    ],
    correctAnswer: 1,
    rationale: 'TSH is most sensitive initial test for hypothyroidism; elevated when thyroid underactive.'
  },
  {
    id: '184',
    recall: 'HYPOTHYROIDISM LAB PATTERN',
    question: 'Which lab pattern is MOST consistent with primary hypothyroidism?',
    options: [
      'Low TSH, low T4.',
      'Elevated TSH, low free T4.',
      'Elevated T4, normal TSH.',
      'Normal TSH, low T3.'
    ],
    correctAnswer: 1,
    rationale: 'Primary hypothyroidism: thyroid fails → T4/T3 drop → pituitary compensates with elevated TSH.'
  },
  {
    id: '185',
    recall: '10-YEAR-OLD DIFFICULTY SUSTAINING ATTENTION EASILY DISTRACTED INTERRUPTS OTHERS',
    question: 'A 10-year-old has difficulty sustaining attention, is easily distracted, and frequently interrupts others. These symptoms must be present for at least:',
    options: [
      '1 month.',
      '3 months.',
      '6 months.',
      '1 year.'
    ],
    correctAnswer: 2,
    rationale: 'ADHD requires ≥6 months of symptoms in two or more settings. (DSM-5-TR)'
  },
  {
    id: '186',
    recall: 'CHILD ARGUES REFUSES RULES ANNOYS OTHERS',
    question: 'A child frequently argues with adults, refuses to comply with rules, and deliberately annoys others but does NOT destroy property or hurt animals. Most likely diagnosis?',
    options: [
      'Conduct disorder.',
      'Oppositional defiant disorder.',
      'Intermittent explosive disorder.',
      'ADHD.'
    ],
    correctAnswer: 1,
    rationale: 'ODD: defiance, irritability, arguing without aggression or violation of others\' rights. (DSM-5-TR)'
  },
  {
    id: '187',
    recall: '12-YEAR-OLD SUDDEN ANGER EPISODES HITTING KICKING THROWING OBJECTS',
    question: 'A 12-year-old frequently has sudden episodes of intense anger resulting in hitting, kicking, or throwing objects. The episodes are out of proportion to the trigger. Most likely diagnosis?',
    options: [
      'Conduct disorder.',
      'Intermittent explosive disorder.',
      'Oppositional defiant disorder.',
      'ADHD.'
    ],
    correctAnswer: 1,
    rationale: 'IED: impulsive, aggressive outbursts not premeditated; disproportionate to provocation. (DSM-5-TR)'
  },
  {
    id: '188',
    recall: 'PATIENT INCREASED ACTIVITY DECREASED SLEEP IMPULSIVE BEHAVIORS 5 DAYS',
    question: 'A patient has increased goal-directed activity, decreased need for sleep, and impulsive risky behaviors for 5 days. Diagnosis?',
    options: [
      'Hypomania.',
      'Anxiety disorder.',
      'Cyclothymia.',
      'Schizoaffective disorder.'
    ],
    correctAnswer: 0,
    rationale: 'Hypomania: 4+ days elevated/irritable mood without marked impairment or hospitalization. (DSM-5-TR)'
  },
  {
    id: '189',
    recall: 'PATIENT AVOIDS LOCATION OF PAST CAR ACCIDENT',
    question: 'A patient avoids driving and refuses to go near the location of a past car accident. This behavior is BEST classified as which PTSD symptom cluster?',
    options: [
      'Intrusive symptoms.',
      'Avoidance.',
      'Hyperarousal.',
      'Negative mood/cognition.'
    ],
    correctAnswer: 1,
    rationale: 'Avoidance of trauma reminders: core PTSD diagnostic criterion; requires ≥1 avoidance behavior. (DSM-5-TR)'
  },
  {
    id: '190',
    recall: 'SYSTEM DYSREGULATION PERSISTENT ANXIETY',
    question: 'Dysregulation of which system is MOST associated with persistent anxiety disorders?',
    options: [
      'Somatic nervous system.',
      'Limbic system.',
      'Endocrine pancreas.',
      'Parietal association cortex.'
    ],
    correctAnswer: 1,
    rationale: 'Limbic system (amygdala, hippocampus, cingulate) mediates emotional responses; dysregulation causes chronic anxiety.'
  },
  {
    id: '191',
    recall: 'SECOND HIGHEST HOMICIDAL BEHAVIOR RISK AFTER SUBSTANCE USE',
    question: 'Which patient population has the SECOND highest risk for homicidal behavior after substance use disorders?',
    options: [
      'PTSD.',
      'Schizophrenia.',
      'ADHD.',
      'Depression.'
    ],
    correctAnswer: 1,
    rationale: 'Violence risk: #1 substance use; #2 schizophrenia (especially paranoid delusions/command hallucinations).'
  },
  {
    id: '192',
    recall: 'CHRONIC ANXIETY REDUCED INHIBITORY CONTROL',
    question: 'Chronic anxiety disorders are associated with reduced inhibitory control from which brain region?',
    options: [
      'Occipital cortex.',
      'Prefrontal cortex.',
      'Cerebellum.',
      'Brainstem.'
    ],
    correctAnswer: 1,
    rationale: 'Prefrontal cortex normally downregulates amygdala activation; dysfunction increases anxiety and fear responses.'
  },
  {
    id: '193',
    recall: 'NATIVE AMERICAN BELIEFS MENTAL HEALTH INTERPRETATION',
    question: 'Which belief may influence mental health interpretation among Native American patients?',
    options: [
      'Mental illness reflects personal weakness.',
      'Illness may reflect imbalance with nature or the environment.',
      'Spiritual experiences should always be interpreted as psychosis.',
      'Looking directly into eyes is mandatory.'
    ],
    correctAnswer: 1,
    rationale: 'Many Native American traditions view wellness as harmony with nature; imbalance causes distress.'
  },
  {
    id: '194',
    recall: 'HISPANIC PATIENT FAMILY INVOLVED TREATMENT DECISIONS',
    question: 'A Hispanic patient states, "My family must be involved in all treatment decisions." What cultural value does this represent?',
    options: [
      'Acculturation.',
      'Familismo.',
      'Cultural assimilation.',
      'Cognitive rigidity.'
    ],
    correctAnswer: 1,
    rationale: 'Familismo: loyalty, responsibility, shared decision-making within extended family structure.'
  },
  {
    id: '195',
    recall: 'PATIENT HOMICIDAL IDEATION BURN GROUP HOME',
    question: 'A patient believes his group home is poisoning him and states, "I\'m thinking about burning the place down." What must the PMHNP assess FIRST?',
    options: [
      'Insight level.',
      'Degree of paranoia.',
      'Access to means, plan, and intent.',
      'Coping skills.'
    ],
    correctAnswer: 2,
    rationale: 'Homicidal ideation requires immediate lethality assessment: plan, means, intent before intervention.'
  },
  {
    id: '196',
    recall: 'PATIENT OVERLY DETAILED RESPONSES EVENTUALLY ANSWERS',
    question: 'A patient gives overly detailed responses but eventually answers the question. What thought process is this?',
    options: [
      'Tangential.',
      'Circumstantial.',
      'Flight of ideas.',
      'Blocking.'
    ],
    correctAnswer: 1,
    rationale: 'Circumstantial: over-detailed but eventually reaches point; tangential never returns to point.'
  },
  {
    id: '197',
    recall: 'TRENDELENBURG SIGN CLINICAL PROBLEM',
    question: 'A patient with a positive Trendelenburg sign demonstrates what clinical problem?',
    options: [
      'Cerebellar gait disturbance.',
      'Weakness of hip abductors (gluteus medius).',
      'Weak quadriceps.',
      'Foot drop.'
    ],
    correctAnswer: 1,
    rationale: 'Trendelenburg sign: hip dips on opposite side during single-leg stance; indicates gluteus medius weakness.'
  },
  {
    id: '198',
    recall: 'ASIAN PATIENT ENERGY FLOW TAI CHI BREATHING EXERCISES',
    question: 'A patient of Asian background explains that emotional balance requires restoring "energy flow" through practices such as Tai Chi and breathing exercises. What is the PMHNP\'s BEST response?',
    options: [
      'Explain that these practices have no medical benefit.',
      'Encourage the patient to discontinue these rituals.',
      'Acknowledge these practices as culturally meaningful and integrate them into the treatment plan.',
      'Replace these practices with Western meditation only.'
    ],
    correctAnswer: 2,
    rationale: 'Asian health concepts often involve Qi/energy balance; integrating safe cultural practices enhances rapport.'
  },
  {
    id: '199',
    recall: 'PTSD HYPERAROUSAL CLUSTER',
    question: 'A patient with PTSD experiences irritability, exaggerated startle response, and insomnia. Which PTSD symptom cluster does this represent?',
    options: [
      'Intrusion symptoms.',
      'Avoidance symptoms.',
      'Hyperarousal symptoms.',
      'Negative alterations in mood.'
    ],
    correctAnswer: 2,
    rationale: 'Hyperarousal: irritability, hypervigilance, exaggerated startle, insomnia, concentration difficulty (DSM-5-TR).'
  },
  {
    id: '200',
    recall: 'PTSD INTRUSION CLUSTER',
    question: 'A patient describes recurrent flashbacks, nightmares, and intrusive memories of a traumatic event. Which PTSD symptom cluster does this represent?',
    options: [
      'Intrusion symptoms.',
      'Avoidance symptoms.',
      'Hyperarousal symptoms.',
      'Negative alterations in cognition.'
    ],
    correctAnswer: 0,
    rationale: 'Intrusion symptoms: flashbacks, nightmares, distressing memories, psychological/physiological reactivity (DSM-5-TR).'
  },
  {
    id: '201',
    recall: 'NATIVE AMERICAN SPIRITUAL VISIONS',
    question: 'A Native American patient reports experiencing visions during a spiritual ceremony. What is the PMHNP\'s BEST response?',
    options: [
      'Diagnose psychosis immediately.',
      'Recognize these as culturally normative spiritual experiences.',
      'Prescribe antipsychotics.',
      'Refer for involuntary commitment.'
    ],
    correctAnswer: 1,
    rationale: 'Culturally normative spiritual experiences should not be pathologized; assess cultural context first.'
  },
  {
    id: '202',
    recall: 'ENMESHMENT FAMILY THERAPY',
    question: 'In family therapy, a mother answers all questions directed to her adult son and makes decisions for him. What family dynamic does this represent?',
    options: [
      'Triangulation.',
      'Enmeshment.',
      'Disengagement.',
      'Scapegoating.'
    ],
    correctAnswer: 1,
    rationale: 'Enmeshment: blurred boundaries, over-involvement, lack of individual autonomy within family system.'
  },
  {
    id: '203',
    recall: 'FREUDIAN SLIP',
    question: 'A patient says, "I hate my wife" instead of "I love my wife." What psychoanalytic concept does this represent?',
    options: [
      'Reaction formation.',
      'Freudian slip (parapraxis).',
      'Displacement.',
      'Sublimation.'
    ],
    correctAnswer: 1,
    rationale: 'Freudian slip: unconscious thoughts/conflicts manifest through verbal/behavioral errors.'
  },
  {
    id: '204',
    recall: 'SOMATIC SYMPTOM DISORDER',
    question: 'A patient has excessive worry about normal physical sensations, frequently seeks medical reassurance, and spends hours researching symptoms online. What is the MOST likely diagnosis?',
    options: [
      'Illness anxiety disorder.',
      'Somatic symptom disorder.',
      'Factitious disorder.',
      'Conversion disorder.'
    ],
    correctAnswer: 1,
    rationale: 'Somatic symptom disorder: excessive thoughts/anxiety/behaviors about physical symptoms (DSM-5-TR).'
  },
  {
    id: '205',
    recall: 'SOMATIC DELUSION',
    question: 'A patient with schizophrenia believes his internal organs are rotting and poisoning his blood. What type of delusion is this?',
    options: [
      'Grandiose delusion.',
      'Persecutory delusion.',
      'Somatic delusion.',
      'Referential delusion.'
    ],
    correctAnswer: 2,
    rationale: 'Somatic delusion: fixed false belief about body functioning or physical health (DSM-5-TR).'
  },
  {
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
    question: 'A 6-year-old reports sexualized touching and says, "My cousin plays with me like this." What is the PMHNP\'s immediate action?',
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
  },
  {
    id: '230',
    recall: 'REFLECTIVE PRACTICE LEARN FROM CLINICAL DECISIONS',
    question: 'Which statement reflects reflective practice?',
    options: [
      'I memorize facts for exams.',
      'I think back on my clinical decisions to learn from them.',
      'I avoid reviewing past mistakes.',
      'I only reflect when supervised.'
    ],
    correctAnswer: 1,
    rationale: 'Reflection integrates theory with practice; enhances clinical reasoning.'
  },
  {
    id: '231',
    recall: 'HUMANISTIC THERAPY SELF ACTUALIZATION',
    question: 'Humanistic therapy focuses on:',
    options: [
      'Unconscious conflict.',
      'Behavioral conditioning.',
      'Self-growth and self-actualization.',
      'Cognitive distortions.'
    ],
    correctAnswer: 2,
    rationale: 'Humanistic theory emphasizes personal meaning, potential, and unconditional positive regard.'
  },
  {
    id: '232',
    recall: 'SNRI CHRONIC PAIN DEPRESSION',
    question: 'Which medication class is helpful for chronic pain with comorbid depression?',
    options: [
      'SSRIs.',
      'SNRIs.',
      'TCAs only.',
      'Benzodiazepines.'
    ],
    correctAnswer: 1,
    rationale: 'SNRIs (e.g., duloxetine) treat both neuropathic pain and depression (FDA).'
  },
  {
    id: '233',
    recall: 'ERIKSON 12 YEAR OLD INDUSTRY VS INFERIORITY',
    question: 'A 12-year-old struggling academically feels inadequate. Which Erikson stage is this?',
    options: [
      'Autonomy vs Shame.',
      'Initiative vs Guilt.',
      'Industry vs Inferiority.',
      'Identity vs Role Confusion.'
    ],
    correctAnswer: 2,
    rationale: 'School-age success builds competence; failure → inferiority.'
  },
  {
    id: '234',
    recall: 'CHILD PATTERNS RIGIDITY AUTISM SPECTRUM',
    question: 'An 8-year-old arranges toys in strict patterns and becomes distressed when disrupted. What is the most likely diagnosis?',
    options: [
      'ADHD.',
      'Autism spectrum disorder.',
      'ODD.',
      'Specific learning disorder.'
    ],
    correctAnswer: 1,
    rationale: 'Restricted interests + rigidity + distress with change = ASD (DSM-5-TR).'
  },
  {
    id: '235',
    recall: 'SSRI FIRST LINE LOWEST OVERDOSE LETHALITY',
    question: 'Why are SSRIs often chosen as first-line antidepressants?',
    options: [
      'They work instantly.',
      'They have the lowest overdose lethality.',
      'They have no side effects.',
      'They prevent bipolar symptoms.'
    ],
    correctAnswer: 1,
    rationale: 'SSRIs are safer in overdose than TCAs/MAOIs (FDA).'
  },
  {
    id: '236',
    recall: 'ADHD TICS STIMULANTS SWITCH STRATTERA ATOMOXETINE',
    question: 'A child with ADHD develops motor tics on stimulants. What is the next step?',
    options: [
      'Increase stimulant dose.',
      'Switch to atomoxetine (Strattera).',
      'Add benzodiazepines.',
      'Ignore tics.'
    ],
    correctAnswer: 1,
    rationale: 'Atomoxetine is non-stimulant; avoids tic exacerbation (FDA).'
  },
  {
    id: '237',
    recall: 'CHILD AGGRESSIVE OUTBURSTS INTERMITTENT EXPLOSIVE DISORDER',
    question: 'A child has repeated episodes of aggressive outbursts disproportionate to triggers. Diagnosis?',
    options: [
      'ODD.',
      'Intermittent explosive disorder.',
      'Conduct disorder.',
      'ADHD.'
    ],
    correctAnswer: 1,
    rationale: 'IED: impulsive aggression; onset often in childhood (DSM-5-TR).'
  },
  {
    id: '238',
    recall: 'CHILD SEXUAL ASSAULT INTERVIEW PRIVATELY',
    question: 'A 6-year-old reports sexual assault. What is the FIRST action?',
    options: [
      'Conduct interview with mother present.',
      'Interview child privately with support available.',
      'Delay interview 1 week.',
      'Ask mother to describe events.'
    ],
    correctAnswer: 1,
    rationale: 'Private interview improves accuracy and safety; protects child disclosure.'
  },
  {
    id: '239',
    recall: 'IDENTIFY RECALL OBJECTS LEARNING MEMORY ASSESSMENT',
    question: 'A child is asked to identify objects and recall them later to assess:',
    options: [
      'Motor skills.',
      'Learning and memory.',
      'Language development.',
      'Judgment.'
    ],
    correctAnswer: 1,
    rationale: 'Identifying and recalling evaluates short-term learning and memory.'
  },
  {
    id: '240',
    recall: 'NMS NEUROLEPTIC MALIGNANT SYNDROME CPK WBC LABS',
    question: 'Which labs support a diagnosis of neuroleptic malignant syndrome?',
    options: [
      '↓CPK, ↓WBC.',
      '↑CPK, ↑WBC.',
      'Normal CPK, ↑glucose.',
      '↑TSH.'
    ],
    correctAnswer: 1,
    rationale: 'Muscle breakdown elevates CPK; infection response elevates WBC; NMS triad: rigidity, fever, AMS.'
  },
  {
    id: '241',
    recall: 'CHEEK PAIN CN V TRIGEMINAL NERVE',
    question: 'Pain in cheek region corresponds to which cranial nerve?',
    options: [
      'CN VII.',
      'CN V.',
      'CN IX.',
      'CN XII.'
    ],
    correctAnswer: 1,
    rationale: 'Trigeminal nerve (CN V) innervates facial sensation and mastication.'
  },
  {
    id: '242',
    recall: 'SUBOXONE FDA APPROVED OPIOID WITHDRAWAL',
    question: 'Which medication is FDA-approved for opioid withdrawal?',
    options: [
      'Librium.',
      'Suboxone.',
      'Naltrexone oral only.',
      'Clonidine.'
    ],
    correctAnswer: 1,
    rationale: 'Suboxone (buprenorphine/naloxone) is FDA approved; clonidine helps symptoms but not FDA-approved (FDA).'
  },
  {
    id: '243',
    recall: 'ADOLESCENT BRAIN SYNAPTIC PRUNING',
    question: 'Which neural process increases efficiency during adolescence?',
    options: [
      'Demyelination.',
      'Synaptic pruning.',
      'Axonal sprouting.',
      'Increased brain volume.'
    ],
    correctAnswer: 1,
    rationale: 'Pruning strengthens important pathways; frontal lobe matures last.'
  },
  {
    id: '244',
    recall: 'PUBERTAL GYNECOMASTIA 14 YEAR OLD NORMAL',
    question: 'A 14-year-old boy has breast enlargement. What is this?',
    options: [
      'Normal pubertal gynecomastia.',
      'Hormonal emergency.',
      'Cancer suspicion.',
      'Steroid use.'
    ],
    correctAnswer: 0,
    rationale: 'Pubertal gynecomastia is common and benign; usually resolves within 1–2 years.'
  },
  {
    id: '245',
    recall: 'TODDLER IRRITABLE OLDER HOME LEAD LEVEL',
    question: 'A 2-year-old recently moved into an older home and is irritable. What should be assessed?',
    options: [
      'Mercury level.',
      'Lead level.',
      'Thyroid panel.',
      'A1C.'
    ],
    correctAnswer: 1,
    rationale: 'Older homes may contain lead paint; irritability + developmental delay = early signs (CDC).'
  },
  {
    id: '246',
    recall: 'DUTY TO WARN TARASOFF CASE',
    question: 'Duty to warn is based on which legal case?',
    options: [
      'Roe v Wade.',
      'Tarasoff v Regents.',
      'Miranda v Arizona.',
      'Brown v Board.'
    ],
    correctAnswer: 1,
    rationale: 'Tarasoff established duty to warn identifiable victims; specific threat to specific person.'
  },
  {
    id: '247',
    recall: 'PRESSURED SPEECH DECREASED SLEEP RISKY BEHAVIOR MANIA',
    question: 'A patient has pressured speech, decreased sleep, elevated mood, and risky behavior. Diagnosis?',
    options: [
      'GAD.',
      'Bipolar I.',
      'Schizoaffective.',
      'ADHD.'
    ],
    correctAnswer: 1,
    rationale: 'Key manic symptoms present; "feels rested with little sleep" = mania (DSM-5-TR).'
  },
  {
    id: '248',
    recall: 'ANOREXIA BMI 14 BRADYCARDIA EKG FIRST',
    question: 'A patient with BMI 14 has bradycardia. What is the FIRST test to order?',
    options: [
      'Lipid panel.',
      'EKG.',
      'MRI.',
      'Cortisol level.'
    ],
    correctAnswer: 1,
    rationale: 'Severe malnutrition → risk of arrhythmia; EKG first; BMI <15 requires medical stabilization (APA).'
  },
  {
    id: '249',
    recall: 'BINGE EATING DISORDER BINGES NO PURGING',
    question: 'A patient binges and then fasts for days but denies purging. Diagnosis?',
    options: [
      'Anorexia restricting type.',
      'Bulimia nervosa.',
      'Binge-eating disorder.',
      'Avoidant/restrictive intake.'
    ],
    correctAnswer: 2,
    rationale: 'Binge-eating disorder: binges without compensatory purging; bulimia = purge behavior (DSM-5-TR).'
  },
  {
    id: '250',
    recall: 'HOSPITAL ERRORS ACTIVELY INVOLVED QUALITY IMPROVEMENT',
    question: 'A new provider is overwhelmed by hospital errors. What should the PMHNP do?',
    options: [
      'Tell the manager to fix it.',
      'Delegate responsibility to others.',
      'Become actively involved in assessing and improving processes.',
      'Ignore the issue.'
    ],
    correctAnswer: 2,
    rationale: 'PMHNP role = collaboration, not delegation; active involvement in quality improvement.'
  },
  {
    id: '251',
    recall: 'FAX LABS REHAB CONTINUITY OF CARE',
    question: 'A patient with opioid use disorder is discharged to rehab and labs return later. What should the PMHNP do?',
    options: [
      'Give results to patient only.',
      'Hold results until next visit.',
      'Fax results to receiving facility.',
      'Discard results.'
    ],
    correctAnswer: 2,
    rationale: 'Continuity of care requires transferring pertinent records; smooth handoff.'
  },
  {
    id: '252',
    recall: 'COLLABORATE OB PRENATAL MENTAL HEALTH ACCESS',
    question: 'A PMHNP wants to improve mental health access for pregnant patients. What is the BEST action?',
    options: [
      'Avoid involvement in prenatal care.',
      'Collaborate with OB to expand access.',
      'Provide care without telling OB.',
      'Refer all patients to PCP.'
    ],
    correctAnswer: 1,
    rationale: 'Collaboration increases access and continuity; collaboration > delegation.'
  },
  {
    id: '253',
    recall: 'INTERVIEW AGGRESSIVE PATIENT SAFETY POSITIONING',
    question: 'When interviewing a potentially aggressive patient, the PMHNP should:',
    options: ['Sit between patient and exit.', 'Conduct interview in isolated locked room.', 'Sit closest to exit with staff nearby.', 'Stand over patient to show authority.'],
    correctAnswer: 2,
    rationale: 'Safety positioning prevents entrapment; never block your own exit.'
  },
  {
    id: '254',
    recall: 'CN VII FACIAL NERVE PUFF CHEEKS',
    question: 'Which cranial nerve allows a patient to puff out their cheeks?',
    options: ['CN III.', 'CN V.', 'CN VII.', 'CN XII.'],
    correctAnswer: 2,
    rationale: 'Facial nerve (CN VII) controls facial expressions; Bell\'s palsy affects CN VII.'
  },
  {
    id: '255',
    recall: 'DISULFIRAM ANTABUSE AVOID ALCOHOL',
    question: 'Which teaching is essential for a patient taking disulfiram?',
    options: ['It reduces alcohol cravings immediately.', 'Avoid ALL alcohol-containing products.', 'It can be taken with wine.', 'It works only with naltrexone.'],
    correctAnswer: 1,
    rationale: 'Alcohol + disulfiram → dangerous reaction; avoid cough syrups, mouthwash, sauces (FDA).'
  },
  {
    id: '256',
    recall: 'CN XII HYPOGLOSSAL TONGUE MOVEMENT',
    question: 'Which nerve is assessed by asking a patient to stick out their tongue?',
    options: ['CN V.', 'CN VII.', 'CN IX.', 'CN XII.'],
    correctAnswer: 3,
    rationale: 'CN XII (hypoglossal) controls tongue movement.'
  },
  {
    id: '257',
    recall: 'TOENAIL FUNGUS KOH TESTING FIRST',
    question: 'A patient presents with thick, yellow toenail. What is the FIRST step?',
    options: ['Start terbinafine.', 'Order LFTs.', 'Scrape and send for KOH testing.', 'Start antibiotics.'],
    correctAnswer: 2,
    rationale: 'Confirm fungal infection before treatment.'
  },
  {
    id: '258',
    recall: 'CHERRY URINE MYOGLOBINURIA RHABDOMYOLYSIS',
    question: 'A man develops cherry-red urine after intense exercise. What test is needed?',
    options: ['CBC.', 'Myoglobin level.', 'Prolactin.', 'TSH.'],
    correctAnswer: 1,
    rationale: 'Cherry urine suggests rhabdomyolysis; muscle breakdown releases myoglobin.'
  },
  {
    id: '259',
    recall: 'DEPAKOTE DARK URINE CHECK LFT',
    question: 'A patient on Depakote develops dark brown urine. What labs are indicated?',
    options: ['CBC.', 'LFTs.', 'TSH.', 'BUN/Creatinine.'],
    correctAnswer: 1,
    rationale: 'Brown urine may indicate liver toxicity (FDA).'
  },
  {
    id: '260',
    recall: 'ERYTHROMYCIN CARBAMAZEPINE INTERACTION REDUCE DOSE',
    question: 'A patient on carbamazepine begins erythromycin. What should the NP do?',
    options: ['Increase carbamazepine.', 'Stop erythromycin.', 'Reduce carbamazepine dose.', 'Switch to lithium.'],
    correctAnswer: 2,
    rationale: 'Macrolides inhibit carbamazepine metabolism.'
  },
  {
    id: '261',
    recall: 'SMOKING CESSATION ZYPREXA DECREASE DOSE',
    question: 'After quitting smoking, a patient on Zyprexa will require:',
    options: ['Higher dose.', 'Lower dose.', 'No dose change.', 'Addition of lithium.'],
    correctAnswer: 1,
    rationale: 'Smoking induces CYP1A2; stopping increases Zyprexa levels (FDA).'
  },
  {
    id: '262',
    recall: 'TEGRETOL REDUCES FLONASE EFFECTIVENESS',
    question: 'Which medication reduces the effectiveness of Flonase?',
    options: ['Lithium.', 'Lamictal.', 'Tegretol.', 'Depakote.'],
    correctAnswer: 2,
    rationale: 'Tegretol is CYP inducer.'
  },
  {
    id: '263',
    recall: 'PERFORMANCE ANXIETY ALBUTEROL SSRI NOT BETA BLOCKER',
    question: 'A patient with performance anxiety uses albuterol. Best maintenance therapy?',
    options: ['Beta-blocker.', 'SSRI.', 'Benzodiazepine.', 'TCA.'],
    correctAnswer: 1,
    rationale: 'Beta-blockers contraindicated with albuterol; SSRI is safer (FDA).'
  },
  {
    id: '264',
    recall: 'INTERFERON WELLBUTRIN LEXAPRO INCREASE SSRI',
    question: 'A patient on Wellbutrin, Interferon, and Lexapro remains depressed. What should the NP do?',
    options: ['Stop interferon.', 'Increase Lexapro.', 'Lower Wellbutrin.', 'Start antipsychotic.'],
    correctAnswer: 1,
    rationale: 'Interferon causes depression; SSRI dose may need uptitration.'
  },
  {
    id: '265',
    recall: 'ACCUTANE WELLBUTRIN MOOD DESTABILIZATION RISK',
    question: 'What is the NP\'s concern when prescribing Wellbutrin to a patient on Accutane?',
    options: ['Hyperthyroidism.', 'Increased risk of mood destabilization or suicidality.', 'Diabetes.', 'Hypertension.'],
    correctAnswer: 1,
    rationale: 'Accutane associated with mood changes (FDA).'
  },
  {
    id: '266',
    recall: 'DEPAKOTE LAMICTAL SJS RISK DOUBLES LEVELS',
    question: 'Depakote increases the risk of which reaction when combined with Lamictal?',
    options: ['Weight gain.', 'SJS.', 'Hypothyroidism.', 'Leukocytosis.'],
    correctAnswer: 1,
    rationale: 'Depakote doubles Lamictal levels → SJS risk (FDA).'
  },
  {
    id: '267',
    recall: 'ODD FIRM CONSISTENT PARENTING FIRST LINE',
    question: 'What is first-line treatment for ODD?',
    options: ['SSRIs.', 'Antipsychotics.', 'Firm, consistent parenting skills.', 'Stimulants.'],
    correctAnswer: 2,
    rationale: 'Behavioral and parent training required.'
  },
  {
    id: '268',
    recall: '13 YEAR OLD ANXIETY 6 MONTHS GAD',
    question: 'A 13-year-old has 6 months of anxiety after a neighborhood shooting. Diagnosis?',
    options: ['PTSD.', 'Adjustment disorder.', 'GAD.', 'ASD.'],
    correctAnswer: 2,
    rationale: 'Duration 6+ months + generalized worry = GAD (DSM-5-TR).'
  },
  {
    id: '269',
    recall: 'RELUCTANT CHILD OPEN ENDED QUESTIONS',
    question: 'A child reluctant to participate in session should be asked:',
    options: ['Closed-ended questions.', 'Yes/no questions.', 'Open-ended questions.', 'Forced-choice questions.'],
    correctAnswer: 2,
    rationale: 'Open-ended encourages expression.'
  },
  {
    id: '270',
    recall: 'ACE INHIBITOR CARDIAC FAILURE HYPERTENSION',
    question: 'ACE inhibitors are prescribed primarily for:',
    options: ['GERD.', 'Cardiac failure/hypertension.', 'Asthma.', 'Arthritis.'],
    correctAnswer: 1,
    rationale: 'ACE inhibitors improve cardiac function.'
  },
  {
    id: '271',
    recall: 'FAMILY CRISIS REVIEW PAST COPING MECHANISMS',
    question: 'During initial interview with family in crisis, what is the FIRST action?',
    options: ['Teach new coping strategies.', 'Review past and current coping mechanisms.', 'Refer to intensive family therapy.', 'Explore financial stressors first.'],
    correctAnswer: 1,
    rationale: 'Crisis intervention identifies what worked before; strengthens immediate stability.'
  },
  {
    id: '272',
    recall: 'STIMULANTS SCHIZOPHRENIA POTENTIATE DOPAMINE',
    question: 'Why are stimulants used cautiously in patients with schizophrenia?',
    options: ['They decrease GABA.', 'They potentiate dopamine release and can worsen psychosis.', 'They increase serotonin excessively.', 'They cause severe orthostatic hypotension.'],
    correctAnswer: 1,
    rationale: 'Schizophrenia involves dopamine dysregulation; stimulants may exacerbate hallucinations/delusions.'
  },
  {
    id: '273',
    recall: 'NIGHT TERRORS NO RECALL NON REM SLEEP',
    question: 'A 6-year-old wakes up screaming at night but has no recall. Diagnosis?',
    options: ['Nightmares.', 'Night terrors.', 'PTSD.', 'Separation anxiety.'],
    correctAnswer: 1,
    rationale: 'Night terrors occur during non-REM sleep; no memory of episode.'
  },
  {
    id: '274',
    recall: '4 YEAR OLD MAGICAL THINKING PREOPERATIONAL STAGE',
    question: 'A 4-year-old reports elaborate dreams about monsters. Best NP response?',
    options: ['Diagnose schizophrenia.', 'Reassure magical thinking is normal for this age.', 'Order MRI.', 'Start antipsychotic.'],
    correctAnswer: 1,
    rationale: 'Piaget preoperational stage: imagination and magical thinking normal.'
  },
  {
    id: '275',
    recall: 'ALCOHOL DEHYDROGENASE MEN WOMEN INTOXICATION',
    question: 'Women become intoxicated more easily than men because:',
    options: ['Women have more body water.', 'Men have more alcohol dehydrogenase enzyme.', 'Women metabolize alcohol faster.', 'Men absorb alcohol more slowly.'],
    correctAnswer: 1,
    rationale: 'Men have higher gastric alcohol dehydrogenase; women absorb more unmetabolized alcohol.'
  },
  {
    id: '276',
    recall: 'DISSEMINATED ENCEPHALOMYELITIS ASSESS ASYMMETRY',
    question: 'A patient suspected of acute disseminated encephalomyelitis should first be assessed for:',
    options: ['Symmetrical reflexes.', 'Asymmetry in motor function or sensation.', 'Visual hallucinations.', 'Cardiac abnormalities.'],
    correctAnswer: 1,
    rationale: 'ADEM presents with motor/sensory asymmetry due to CNS demyelination.'
  },
  {
    id: '277',
    recall: 'MORO REFLEX DISAPPEARS 4 MONTHS',
    question: 'The Moro (startle) reflex normally disappears by:',
    options: ['1 month.', '2 months.', '4 months.', '8 months.'],
    correctAnswer: 2,
    rationale: 'Persistence beyond 4 months suggests neurological abnormality.'
  },
  {
    id: '278',
    recall: 'GRASP REFLEX 2 YEAR OLD ABNORMAL',
    question: 'A 2-year-old still exhibiting grasp reflex indicates:',
    options: ['Normal development.', 'Sign of giftedness.', 'Neurological abnormality requiring evaluation.', 'Trauma response.'],
    correctAnswer: 2,
    rationale: 'Primitive reflexes should disappear by 6 months; persistence suggests delay.'
  },
  {
    id: '279',
    recall: 'ADHD PARENT ANXIOUS STOP TEACHING ADDRESS ANXIETY',
    question: 'A parent becomes anxious during ADHD teaching. What should NP do?',
    options: ['Continue teaching.', 'Stop teaching and address parent\'s anxiety.', 'Increase stimulant dose.', 'Call CPS.'],
    correctAnswer: 1,
    rationale: 'Parent anxiety interferes with understanding; address it to improve engagement.'
  },
  {
    id: '280',
    recall: 'CHILD EXCESS CALORIES STAFF DIETICIAN MANAGER',
    question: 'A child in residential care receives excess calories due to staff. NP should:',
    options: ['Ignore it.', 'Report staff to HR.', 'Meet with dietician and discuss with manager.', 'Reduce child\'s meals alone.'],
    correctAnswer: 2,
    rationale: 'Interdisciplinary correction ensures safe nutritional care.'
  },
  {
    id: '281',
    recall: 'T TEST COMPARE MEANS TWO GROUPS',
    question: 'A T-test is used to:',
    options: ['Compare means between two groups.', 'Compare three or more groups.', 'Measure correlation between variables.', 'Evaluate reliability of scales.'],
    correctAnswer: 0,
    rationale: 'T-test examines difference between two group means; ANOVA for ≥3 groups.'
  },
  {
    id: '282',
    recall: 'ANTIBIOTIC ANTIPSYCHOTIC INTERACTION DECREASE DOSE',
    question: 'A patient stabilized on antipsychotics is given 14-day antibiotic. Best action?',
    options: ['Increase antipsychotic.', 'Decrease antipsychotic dose.', 'Stop antibiotic.', 'Do nothing.'],
    correctAnswer: 1,
    rationale: 'Some antibiotics inhibit antipsychotic metabolism.'
  },
  {
    id: '283',
    recall: 'WORKING PHASE THERAPY IDENTIFY GOALS',
    question: 'A patient in working phase reports anxiety and insomnia. NP should:',
    options: ['Terminate therapy.', 'Identify and refine treatment goals.', 'Restart orientation phase.', 'Refer out immediately.'],
    correctAnswer: 1,
    rationale: 'Working phase focuses on goals, interventions, insight building.'
  },
  {
    id: '284',
    recall: 'IV DRUG USE COGNITIVE DECLINE HIV TEST',
    question: 'A patient with long-term IV drug use shows cognitive decline. Appropriate test?',
    options: ['CT head.', 'HIV test.', 'B12 level.', 'CBC.'],
    correctAnswer: 1,
    rationale: 'HIV-associated neurocognitive disorder common in long-term IV use.'
  },
  {
    id: '285',
    recall: 'ANTACIDS REDUCE ANTIPSYCHOTIC ABSORPTION 2 HOURS',
    question: 'What teaching is appropriate for patients taking antacids and antipsychotics?',
    options: ['Take together for better absorption.', 'Avoid antacids within 2 hours of antipsychotics.', 'Increase antipsychotic dose.', 'Stop antacids permanently.'],
    correctAnswer: 1,
    rationale: 'Antacids reduce gastric absorption of antipsychotics.'
  },
  {
    id: '286',
    recall: '75 YEAR OLD DISORIENTED HALLUCINATIONS UTI FIRST',
    question: 'A 75-year-old is wandering, confused, hallucinating. What should NP do FIRST?',
    options: ['Increase antipsychotic.', 'Order urine analysis.', 'Start SSRI.', 'Begin memory testing.'],
    correctAnswer: 1,
    rationale: 'Delirium in elderly commonly caused by UTI; rule out medical causes first.'
  },
  {
    id: '287',
    recall: 'GRIEF IDEALIZATION DEFENSE MECHANISM',
    question: 'A client grieving describes deceased husband as "perfect and flawless," ignoring past conflicts. Defense mechanism?',
    options: ['Projection.', 'Idealization.', 'Intellectualization.', 'Regression.'],
    correctAnswer: 1,
    rationale: 'Idealization: attributing exaggerated positive qualities to manage emotional pain.'
  },
  {
    id: '288',
    recall: 'FOSTER CARE MINIMAL EMOTION RAD',
    question: 'A young child in foster care shows minimal emotional expression and limited interest in food. Diagnosis?',
    options: ['Autism spectrum disorder.', 'Reactive attachment disorder.', 'Separation anxiety.', 'PTSD.'],
    correctAnswer: 1,
    rationale: 'RAD arises from early neglect; leads to emotional withdrawal, difficulty bonding.'
  },
  {
    id: '289',
    recall: 'AUTISM MIRROR NEURONS IMPAIRED',
    question: 'A child with autism shows decreased responsiveness to parents. This may relate to:',
    options: ['Excess serotonin.', 'Impaired mirror neuron activity.', 'Low dopamine.', 'Increased oxytocin.'],
    correctAnswer: 1,
    rationale: 'Research links autism with altered mirror neuron system.'
  },
  {
    id: '290',
    recall: 'OSTEOPOROSIS PREVENTION WEIGHT BEARING EXERCISE',
    question: 'Which recommendation helps prevent osteoporosis?',
    options: ['Avoid weight-bearing exercise.', 'Increase caffeine intake.', 'Weight-bearing exercise, no smoking.', 'Stop calcium intake.'],
    correctAnswer: 2,
    rationale: 'Weight-bearing exercise strengthens bone; smoking/excess caffeine increase loss.'
  },
  {
    id: '291',
    recall: 'FRONTAL LOBE INJURY INAPPROPRIATE SOCIAL BEHAVIOR',
    question: 'A patient with frontal lobe injury is MOST likely to show:',
    options: ['Auditory hallucinations.', 'Inappropriate social behavior.', 'Vision loss.', 'Ataxia.'],
    correctAnswer: 1,
    rationale: 'Frontal lobe lesions disrupt executive functioning, inhibition, social judgment.'
  },
  {
    id: '292',
    recall: 'MENTAL HEALTH BUSINESS PRIORITIZE QUALITY',
    question: 'When starting mental-health business, PMHNP should prioritize:',
    options: ['Quantity of services.', 'Quality of care delivery.', 'Minimal documentation.', 'Avoiding collaboration.'],
    correctAnswer: 1,
    rationale: 'Quality drives trust, safety, sustainability.'
  },
  {
    id: '293',
    recall: 'INCAPACITATED NO FAMILY ETHICS COMMITTEE',
    question: 'A patient is incapacitated with no family decision-maker. NP should:',
    options: ['Make decisions independently.', 'Consult ethics committee.', 'Assign guardian without approval.', 'Begin treatment without consent.'],
    correctAnswer: 1,
    rationale: 'Ethics committees guide complex capacity/surrogacy decisions.'
  },
  {
    id: '294',
    recall: 'CHILD BIPOLAR PSYCHOTHERAPY FIRST LINE',
    question: 'What is FIRST-line treatment for child with bipolar depression?',
    options: ['High-dose SSRI.', 'Mood stabilizer immediately.', 'Psychotherapy before medications.', 'Stimulants.'],
    correctAnswer: 2,
    rationale: 'For children, psychotherapy foundational; pharmacology added based on severity.'
  },
  {
    id: '295',
    recall: 'IMMIGRANT LANGUAGE BARRIER TRAINED INTERPRETER',
    question: 'A newly immigrated patient does not understand NP. Best action?',
    options: ['Speak louder.', 'Use family as interpreter.', 'Request trained medical interpreter.', 'Give written instructions only.'],
    correctAnswer: 2,
    rationale: 'Certified interpreters prevent miscommunication, protect privacy.'
  },
  {
    id: '296',
    recall: 'ALZHEIMER EARLIEST SIGN MEMORY IMPAIRMENT',
    question: 'The earliest sign of Alzheimer\'s disease is typically:',
    options: ['Hallucinations.', 'Motor decline.', 'Memory impairment.', 'Aphasia.'],
    correctAnswer: 2,
    rationale: 'Short-term memory loss most consistent early feature.'
  },
  {
    id: '297',
    recall: 'MALPRACTICE CASE EHR DOCUMENTATION EXAMINED',
    question: 'In malpractice case, what record will be examined closely?',
    options: ['Verbal recollection.', 'EHR documentation.', 'Patient beliefs.', 'NP personal notes at home.'],
    correctAnswer: 1,
    rationale: 'EHR documentation is primary legal evidence of patient care.'
  },
  {
    id: '298',
    recall: 'DIABETIC NEUROPATHIC PAIN GABAPENTIN',
    question: 'Which medication is appropriate for diabetic neuropathic pain?',
    options: ['Prozac.', 'Neurontin (Gabapentin).', 'Haldol.', 'Benadryl.'],
    correctAnswer: 1,
    rationale: 'Gabapentinoids first-line for neuropathic pain (FDA).'
  },
  {
    id: '299',
    recall: 'STAFF READINESS FOR CHANGE WRITTEN SURVEYS',
    question: 'How can hospital staff readiness for change be assessed?',
    options: ['By assuming readiness.', 'Through written staff surveys.', 'Forcing change quickly.', 'Eliminating dissent.'],
    correctAnswer: 1,
    rationale: 'Surveys measure readiness, barriers, attitudes.'
  },
  {
    id: '300',
    recall: 'NMS FROM RISPERDAL AVOID ZYPREXA',
    question: 'A patient who developed NMS from Risperdal should avoid which antipsychotic?',
    options: ['Abilify.', 'Zyprexa.', 'Clozapine.', 'Latuda.'],
    correctAnswer: 1,
    rationale: 'Zyprexa has higher NMS association; avoid similar agents.'
  },
  {
    id: '301',
    recall: 'MENOPAUSE HORMONE REPLACEMENT THERAPY',
    question: 'What is appropriate option for symptomatic menopausal women?',
    options: ['High-dose testosterone.', 'Hormone replacement therapy.', 'Only psychotherapy.', 'Antipsychotic medication.'],
    correctAnswer: 1,
    rationale: 'Estrogen replacement helps vasomotor symptoms when not contraindicated.'
  },
  {
    id: '302',
    recall: 'MENTAL HEALTH PARITY ACT 1996 EQUAL COVERAGE',
    question: 'The Mental Health Parity Act of 1996 ensures:',
    options: ['Mental health receives less coverage.', 'Equal annual/lifetime limits for mental and physical illness.', 'Only inpatient mental health covered.', 'Only psychotherapy equalized.'],
    correctAnswer: 1,
    rationale: 'Act requires same financial limits for mental as medical conditions.'
  },
  {
    id: '303',
    recall: 'ODD PREVENT CONDUCT DISORDER MOOD AGGRESSION THERAPY',
    question: 'What intervention helps prevent ODD from progressing to conduct disorder?',
    options: ['Antipsychotics only.', 'Mood- and aggression-targeted therapy.', 'Hospitalization.', 'Immediate stimulant treatment.'],
    correctAnswer: 1,
    rationale: 'Therapy addressing mood dysregulation/aggression reduces escalation.'
  },
  {
    id: '304',
    recall: 'VAGUE DEPRESSION BECK DEPRESSION INVENTORY',
    question: 'A patient presents with vague depressive symptoms and irritability. What scale is appropriate?',
    options: ['AIMS.', 'Beck Depression Inventory.', 'COWS.', 'SLUMS.'],
    correctAnswer: 1,
    rationale: 'BDI assesses severity of depressive symptoms.'
  },
  {
    id: '305',
    recall: 'DELUSIONAL DISORDER TV INFILTRATION NON BIZARRE',
    question: 'A patient believes someone infiltrated church after seeing TV program 2 years ago. Diagnosis?',
    options: ['Schizophrenia.', 'PTSD.', 'Delusional disorder.', 'Brief psychotic disorder.'],
    correctAnswer: 2,
    rationale: 'Non-bizarre fixed delusions >1 month with normal functioning = delusional disorder (DSM-5-TR).'
  },
  {
    id: '306',
    recall: 'FIBROMYALGIA SNRI CYMBALTA TREATMENT',
    question: 'Which medication class is commonly used in fibromyalgia treatment?',
    options: ['Antipsychotics.', 'SNRIs such as Cymbalta.', 'Antibiotics.', 'Beta blockers.'],
    correctAnswer: 1,
    rationale: 'Fibromyalgia managed with SNRIs, TCAs, gabapentinoids (FDA).'
  },
  {
    id: '307',
    recall: 'FIBROMYALGIA SEXUAL ABUSE HISTORY ASSOCIATED',
    question: 'Which psychosocial factor is commonly associated with fibromyalgia?',
    options: ['Compulsive lying.', 'Sexual abuse history.', 'High IQ.', 'Narcissistic traits.'],
    correctAnswer: 1,
    rationale: 'Trauma history frequently reported among individuals with fibromyalgia.'
  },
  {
    id: '308',
    recall: 'HLA B1502 CARBAMAZEPINE SJS ASIAN POPULATION',
    question: 'Presence of HLA-B1502 is associated with severe reactions to:',
    options: ['Lithium.', 'Tegretol (carbamazepine).', 'Prozac.', 'Lamictal only.'],
    correctAnswer: 1,
    rationale: 'HLA-B1502 increases SJS/TEN risk with carbamazepine in Asian populations (FDA).'
  },
  {
    id: '309',
    recall: 'STEROID INHALERS SLOW BONE GROWTH CHILDREN',
    question: 'Long-term steroid inhaler use in children may cause:',
    options: ['Increased final height.', 'Slowed bone growth.', 'Enhanced muscle mass.', 'No physiological changes.'],
    correctAnswer: 1,
    rationale: 'Inhaled steroids can reduce growth velocity with chronic use.'
  },
  {
    id: '310',
    recall: 'TEGRETOL CARBAMAZEPINE AGRANULOCYTOSIS HYPONATREMIA',
    question: 'Which condition requires monitoring in patient taking carbamazepine?',
    options: ['Hypercalcemia.', 'Agranulocytosis.', 'Hyperthyroidism.', 'Hypokalemia.'],
    correctAnswer: 1,
    rationale: 'Tegretol can cause WBC suppression and hyponatremia (FDA).'
  },
  {
    id: '311',
    recall: 'REFEEDING SYNDROME ANOREXIA STOMACH PAIN',
    question: 'A patient with anorexia resumes eating and develops stomach pain. Likely cause?',
    options: ['IBS flare.', 'Refeeding syndrome.', 'Metabolic alkalosis.', 'Viral gastroenteritis.'],
    correctAnswer: 1,
    rationale: 'Refeeding causes electrolyte shifts, GI discomfort due to delayed gastric emptying.'
  },
  {
    id: '312',
    recall: 'LONG TERM LITHIUM SYNTHROID HYPOTHYROID',
    question: 'Which medication may be required in patients on long-term lithium?',
    options: ['Haldol.', 'Synthroid.', 'Keppra.', 'Ativan.'],
    correctAnswer: 1,
    rationale: 'Lithium can induce hypothyroidism requiring thyroid replacement (FDA).'
  },
  {
    id: '313',
    recall: 'MEDICATION RENEWAL TERTIARY PREVENTION',
    question: 'Renewing medication for known chronic condition is example of:',
    options: ['Primary prevention.', 'Secondary prevention.', 'Tertiary prevention.', 'Crisis intervention.'],
    correctAnswer: 2,
    rationale: 'Tertiary prevention reduces complications of existing disease.'
  },
  {
    id: '314',
    recall: 'CLOCK DRAWING PARIETAL LOBE VISUOSPATIAL',
    question: 'A patient unable to complete clock-drawing task likely has impairment in:',
    options: ['Brainstem.', 'Parietal lobe/right hemisphere.', 'Cerebellum.', 'Occipital lobe.'],
    correctAnswer: 1,
    rationale: 'Clock drawing requires visuospatial ability, executive processing in parietal/dorsolateral regions.'
  },
  {
    id: '315',
    recall: 'REMERON MIRTAZAPINE APPETITE WEIGHT GAIN',
    question: 'Which antidepressant is commonly used to stimulate appetite and weight gain?',
    options: ['Zoloft.', 'Remeron (mirtazapine).', 'Prozac.', 'Paxil.'],
    correctAnswer: 1,
    rationale: 'Mirtazapine increases appetite, improves sleep (FDA).'
  },
  {
    id: '316',
    recall: 'RISPERDAL OFF LABEL OCD DOCUMENT INFORMED CONSENT',
    question: 'When prescribing Risperidone off-label for OCD, NP must:',
    options: ['Avoid telling patient it is off-label.', 'Document patient/parent education and informed consent.', 'Increase dose rapidly.', 'Use only if SSRIs fail three times.'],
    correctAnswer: 1,
    rationale: 'Off-label prescribing requires clear documentation of risks, benefits, patient understanding.'
  },
  {
    id: '317',
    recall: 'FLONASE DEPAKOTE MOOD INSTABILITY INCREASE DEPAKOTE',
    question: 'A patient taking Flonase and Depakote shows mood instability. Adjustment recommended?',
    options: ['Stop Flonase immediately.', 'Increase Depakote dose.', 'Reduce Depakote dose.', 'Add antipsychotic first.'],
    correctAnswer: 1,
    rationale: 'Steroid effects may destabilize mood; Depakote dose may need increase.'
  },
  {
    id: '318',
    recall: 'ACCUTANE PREGNANCY STOP MEDICATION TERATOGENIC',
    question: 'A pregnant patient is taking Accutane. First action?',
    options: ['Reduce dose.', 'Continue under monitoring.', 'Stop medication immediately.', 'Add folic acid.'],
    correctAnswer: 2,
    rationale: 'Accutane is teratogenic; pregnancy requires immediate discontinuation (FDA).'
  },
  {
    id: '319',
    recall: 'PARALYSIS AFTER LOSS FRIEND CONVERSION DISORDER',
    question: 'A patient becomes paralyzed after losing close friend. This suggests:',
    options: ['Factitious disorder.', 'Conversion disorder.', 'Somatic symptom disorder.', 'Malingering.'],
    correctAnswer: 1,
    rationale: 'Conversion disorder: neurological symptoms triggered by psychological stress (DSM-5-TR).'
  },
  {
    id: '320',
    recall: 'VIAGRA SILDENAFIL RAPID ACTING 30 60 MINUTES',
    question: 'Which teaching is correct regarding sildenafil (Viagra)?',
    options: ['Must be taken every day', 'Has immediate effect upon swallowing', 'Works within 30–60 minutes', 'Should be taken with heavy meals'],
    correctAnswer: 2,
    rationale: 'Viagra typically works within an hour; high-fat meals delay onset.'
  },
  {
    id: '321',
    recall: 'CHILD COUSIN INAPPROPRIATE PLAY INVOLVE PARENTS',
    question: 'A child says her cousin engages in inappropriate sexual play with her. NP should:',
    options: ['Ignore until more evidence develops', 'Ask for explicit details', 'Involve the parent and ensure supervision', 'Blame the child for participating'],
    correctAnswer: 2,
    rationale: 'Safety and parental involvement are immediate priorities. (Mandated reporting applies if abuse is suspected.)'
  },
  {
    id: '322',
    recall: 'CHILD BROTHER SODOMY NOT LEAVE ALONE REPORT CPS',
    question: 'A child discloses that her brother sodomized her. First NP action?',
    options: ['Provide therapy only', 'Ensure she is not left with the brother and report to CPS', 'Ask for graphic details', 'Schedule a follow-up'],
    correctAnswer: 1,
    rationale: 'Sibling sexual abuse requires immediate protection and mandated reporting.'
  },
  {
    id: '323',
    recall: 'PATIENT AGGRESSIVE DISRESPECTFUL SET LIMITS',
    question: 'A patient becomes verbally aggressive toward staff. Best response?',
    options: ['Ignore behavior', 'Set clear limits and boundaries', 'Use restraints immediately', 'Terminate care'],
    correctAnswer: 1,
    rationale: 'De-escalation begins with clearly defined behavioral limits.'
  },
  {
    id: '324',
    recall: 'DID I SAY SOMETHING UPSET YOU THERAPEUTIC',
    question: 'A patient becomes suddenly irritated. The MOST therapeutic response is:',
    options: ['Calm down.', 'Did I say something that upset you?', 'You always act like this.', 'I\'ll come back later.'],
    correctAnswer: 1,
    rationale: 'Inviting clarification reduces defensiveness and promotes insight.'
  },
  {
    id: '325',
    recall: 'ACT VS RECOVERY MODEL COMMUNITY CARE VS HOPE',
    question: 'Which statement correctly distinguishes ACT from the Recovery Model?',
    options: ['ACT focuses on community-based integrated care; Recovery emphasizes hope and meaning', 'ACT is inpatient-only; Recovery is outpatient-only', 'Recovery Model avoids community involvement', 'ACT discourages autonomy'],
    correctAnswer: 0,
    rationale: 'ACT supports integrated team care; Recovery Model supports empowerment and purposeful living.'
  },
  {
    id: '326',
    recall: 'SCHIZOPHRENIFORM SOCIAL SKILLS TRAINING INTERVENTION',
    question: 'A patient with schizophreniform disorder is at risk of transitioning to schizophrenia. Best early intervention?',
    options: ['Long-term hospitalization', 'Group social skills training', 'ECT', 'Stop all medications'],
    correctAnswer: 1,
    rationale: 'Social skills training reduces functional decline and supports long-term outcomes.'
  },
  {
    id: '327',
    recall: 'ACUTE STRESS DISORDER VS ADJUSTMENT DISORDER TRAUMA',
    question: 'Which finding supports acute stress disorder rather than adjustment disorder?',
    options: ['Symptoms appear after 4 months', 'Triggered by trauma with dissociation', 'Triggered by minor stressor', 'No functional impairment'],
    correctAnswer: 1,
    rationale: 'ASD follows trauma and includes dissociation; adjustment disorder does not.'
  },
  {
    id: '328',
    recall: 'MEDICATION INDUCED PARKINSONISM DOPAMINE DEPLETION',
    question: 'Medication-induced parkinsonism is caused by:',
    options: ['Increased dopamine', 'Decreased dopamine in nigrostriatal pathway', 'Increased glutamate', 'Increased serotonin'],
    correctAnswer: 1,
    rationale: 'EPS results from dopamine blockade in the movement pathway.'
  },
  {
    id: '329',
    recall: 'PCP FALSE POSITIVE EFFEXOR TOXICOLOGY',
    question: 'A toxicology screen is positive for PCP. Which medication commonly causes this?',
    options: ['Zoloft', 'Effexor', 'Lithium', 'Depakote'],
    correctAnswer: 1,
    rationale: 'Effexor and its metabolites frequently produce false positives for PCP.'
  },
  {
    id: '330',
    recall: '19 YEAR OLD NATIVE AMERICAN SUICIDE CULTURAL BELIEF',
    question: 'A 19-year-old Native American died by suicide. Which cultural factor may contribute?',
    options: ['Suicide fully accepted as normal', 'Holistic worldview viewing death as part of natural balance', 'High serotonin levels', 'Prohibition on healing rituals'],
    correctAnswer: 1,
    rationale: 'Cultural beliefs around nature, balance, and historical trauma affect suicide rates.'
  },
  {
    id: '331',
    recall: 'ADOLESCENT GENDER IDENTITY CONFIDENTIALITY SAFETY',
    question: 'A 13-year-old discloses gender identity concerns but fears parental reaction. Best NP response?',
    options: ['Immediately inform parents', 'Validate feelings and maintain confidentiality unless safety is at risk', 'Recommend inpatient admission', 'Discourage discussion of gender'],
    correctAnswer: 1,
    rationale: 'Autonomy and safety guide care; confidentiality is maintained unless self-harm is present.'
  },
  {
    id: '332',
    recall: 'ENCOPRESIS ASSESS PARENT UNDERSTANDING FIRST',
    question: 'A child presents with encopresis. FIRST action?',
    options: ['Start laxatives immediately', 'Assess parental understanding and toileting routine', 'Order CT scan', 'Hospitalize child'],
    correctAnswer: 1,
    rationale: 'Behavioral patterns and parent knowledge must be assessed prior to intervention.'
  },
  {
    id: '333',
    recall: 'CORE PTSD SYMPTOMS INTRUSION FLASHBACKS',
    question: 'Which symptom cluster is essential for diagnosing PTSD?',
    options: ['Euphoria', 'Intrusion symptoms (e.g., flashbacks)', 'Obsessions', 'Pressured speech'],
    correctAnswer: 1,
    rationale: 'PTSD requires intrusion, avoidance, negative mood/cognition, and arousal symptoms following trauma.'
  },
  {
    id: '334',
    recall: 'RESIDENTIAL TO IOP ALCOHOL SELF MEDICATE BARRIER',
    question: 'Which factor would be a barrier to stepping down to a lower level of care?',
    options: ['He will see a therapist twice weekly', 'Using alcohol to self-medicate depression', 'New treatment environment', 'Structured group meetings'],
    correctAnswer: 1,
    rationale: 'Using alcohol to manage depression indicates unstable coping skills and high relapse risk, making a lower level of care unsafe.'
  },
  {
    id: '335',
    recall: 'BORDERLINE PERSONALITY DISORDER DEPRESSION SSRI',
    question: 'A client with borderline personality disorder presents with depressive symptoms. What medication is appropriate?',
    options: ['MAOI', 'TCA', 'SSRI', 'SNRI'],
    correctAnswer: 2,
    rationale: 'SSRIs are first-line for depression in BPD due to safety and tolerability.'
  },
  {
    id: '336',
    recall: 'CHRONIC PAIN AFRAID MEDICATION ACUPUNCTURE',
    question: 'A patient with chronic pain refuses medications. What is an appropriate alternative?',
    options: ['Force medication trial', 'Acupuncture discussion', 'Start opioids', 'Dismiss patient'],
    correctAnswer: 1,
    rationale: 'Non-pharmacologic pain modalities such as acupuncture help patients fearful of medication.'
  },
  {
    id: '337',
    recall: 'SCOPE VS STANDARDS STATE VS ANA',
    question: 'Scope of practice for a PMHNP is defined by:',
    options: ['The ANA', 'Federal law', 'The state', 'The workplace'],
    correctAnswer: 2,
    rationale: 'Each state determines NP scope; ANA defines standards of care.'
  },
  {
    id: '338',
    recall: 'SCHIZOPHRENIA SOCIALIZATION TERTIARY PREVENTION',
    question: 'Encouraging socialization for a patient with schizophrenia is an example of:',
    options: ['Primary prevention', 'Secondary prevention', 'Tertiary prevention', 'Crisis intervention'],
    correctAnswer: 2,
    rationale: 'Tertiary prevention reduces disability in established illness.'
  },
  {
    id: '339',
    recall: 'CHILD SCHOOLMATE DIED NORMALIZE GRIEF',
    question: 'When educating children after the death of a peer, the PMHNP should:',
    options: ['Avoid discussing grief', 'Tell them to stop crying', 'Normalize the grieving process', 'Focus only on academics'],
    correctAnswer: 2,
    rationale: 'Normalizing grief provides support and reduces anxiety.'
  },
  {
    id: '340',
    recall: '70 YEAR OLD ANXIETY HIPPOCAMPUS',
    question: 'Which brain structure is most associated with anxiety disorders?',
    options: ['Frontal cortex', 'Hippocampus', 'Brainstem', 'Occipital lobe'],
    correctAnswer: 1,
    rationale: 'The hippocampus regulates fear memory and plays a role in anxiety.'
  },
  {
    id: '341',
    recall: 'SCHIZOPHRENIA ANATOMY ENLARGED VENTRICLES',
    question: 'Which structural brain change is associated with schizophrenia?',
    options: ['Reduced ventricles', 'Enlarged ventricles', 'Enlarged cerebellum', 'Thickened cortex'],
    correctAnswer: 1,
    rationale: 'Enlarged ventricles are a well-established neuroanatomical finding in schizophrenia.'
  },
  {
    id: '342',
    recall: 'SCHIZOPHRENIA CONCRETE THINKING FLAT AFFECT',
    question: 'Which finding aligns with schizophrenia?',
    options: ['Abstract thinking and full affect', 'Concrete thinking and flat affect', 'Hyperverbal and euphoric', 'Euphoric with flight of ideas'],
    correctAnswer: 1,
    rationale: 'Schizophrenia commonly features concrete thinking and flat affect.'
  },
  {
    id: '343',
    recall: 'FAMILY CRISIS WORK CALMEST MEMBER',
    question: 'In a family crisis, the PMHNP should first:',
    options: ['Medicate everyone', 'Ignore family dynamics', 'Identify the calmest member to anchor intervention', 'Begin with the most distressed member'],
    correctAnswer: 2,
    rationale: 'Working with the family\'s stabilizing figure helps re-establish order.'
  },
  {
    id: '344',
    recall: 'NICOTINE GROUP WANTS QUIT OFFER 1 ON 1 THERAPY',
    question: 'A client in nicotine cessation group wants to discontinue due to discomfort discussing issues. Best step?',
    options: ['Terminate him', 'Start Wellbutrin immediately', 'Offer 1:1 interpersonal therapy', 'Tell him to continue regardless'],
    correctAnswer: 2,
    rationale: 'Some clients benefit from individualized support before group participation.'
  },
  {
    id: '345',
    recall: 'BEFORE DBT MINDFULNESS FIRST',
    question: 'Before beginning DBT skill work, the FIRST step is:',
    options: ['Assign homework', 'Begin mindfulness exercises', 'Start exposure therapy', 'Explore trauma'],
    correctAnswer: 1,
    rationale: 'Mindfulness is the foundation of DBT and precedes other modules.'
  },
  {
    id: '346',
    recall: '12 YEAR OLD ICE WATER CONCRETE OPERATIONS PIAGET',
    question: 'A 12-year-old explaining ice → water shows which Piaget stage?',
    options: ['Preoperational', 'Concrete operations', 'Formal operations', 'Sensory-motor'],
    correctAnswer: 1,
    rationale: 'Understanding conservation and reversible processes is concrete operations.'
  },
  {
    id: '347',
    recall: '12 YEAR OLD ABSTRACT THINKING FORMAL OPERATIONS',
    question: 'A 12-year-old completes abstract school projects. Piaget stage?',
    options: ['Preoperational', 'Concrete operations', 'Formal operations', 'Sensory-motor'],
    correctAnswer: 2,
    rationale: 'Formal operations involves abstract, hypothetical reasoning.'
  },
  {
    id: '348',
    recall: '22 MONTH OLD GRASP REFLEX ABNORMAL NEUROLOGY',
    question: 'A 22-month-old grabs your finger with a primitive reflex. Best action?',
    options: ['Reassure as normal', 'Neurology referral or x-ray', 'Teach milestones', 'Ignore'],
    correctAnswer: 1,
    rationale: 'Grasp reflex should fade by 5–6 months; persistence is abnormal.'
  },
  {
    id: '349',
    recall: '7 YEAR OLD RULE FOLLOWING INDUSTRY VS INFERIORITY',
    question: 'A 7-year-old distressed because peers "don\'t follow rules." Erikson stage?',
    options: ['Autonomy vs shame', 'Initiative vs guilt', 'Industry vs inferiority', 'Identity vs role confusion'],
    correctAnswer: 2,
    rationale: 'This stage centers on rules, productivity, and competence.'
  },
  {
    id: '350',
    recall: 'LEWY BODY DEMENTIA VISUAL HALLUCINATIONS',
    question: 'Which symptom suggests Lewy body dementia?',
    options: ['Pure memory loss only', 'Visual hallucinations', 'No cognitive fluctuation', 'Elevated creatinine'],
    correctAnswer: 1,
    rationale: 'Visual hallucinations are characteristic of LBD.'
  },
  {
    id: '351',
    recall: 'SNIFFING ACETONE SEND ER TOXIC',
    question: 'A patient says he feels "funny" after sniffing acetone. NP should:',
    options: ['Give fluids', 'Treat at home', 'Refer to ER immediately', 'Start antidepressant'],
    correctAnswer: 2,
    rationale: 'Acetone inhalation is toxic and requires emergency evaluation.'
  },
  {
    id: '352',
    recall: 'DECREASED LIBIDO CHECK TESTOSTERONE',
    question: 'A patient reports reduced libido. First lab to order?',
    options: ['Cortisol', 'Testosterone', 'Progesterone', 'Potassium'],
    correctAnswer: 1,
    rationale: 'Low testosterone is a common, correctable cause of decreased libido.'
  },
  {
    id: '353',
    recall: 'KAVA KAVA REDUCES LEVODOPA EFFECTIVENESS',
    question: 'Which herbal supplement decreases the effectiveness of levodopa?',
    options: ['Ginseng', 'Kava kava', 'St. John\'s Wort', 'Valerian'],
    correctAnswer: 1,
    rationale: 'Kava kava interferes with dopamine pathways and reduces levodopa\'s effect.'
  },
  {
    id: '354',
    recall: 'MOOD STABILIZER LESS WEIGHT GAIN LAMICTAL',
    question: 'Which mood stabilizer is preferred for a patient concerned about weight gain?',
    options: ['Depakote', 'Lithium', 'Lamictal', 'Zyprexa'],
    correctAnswer: 2,
    rationale: 'Lamotrigine is weight-neutral, unlike lithium and Depakote which often contribute to weight gain.'
  },
  {
    id: '355',
    recall: 'WEIGHT NEUTRAL ANTIPSYCHOTIC LATUDA ABILIFY GEODON',
    question: 'A patient refuses medications that cause weight gain. Which antipsychotic is appropriate?',
    options: ['Olanzapine', 'Risperidone', 'Latuda', 'Clozapine'],
    correctAnswer: 2,
    rationale: 'Latuda, Geodon, and Abilify are weight-neutral; Olanzapine and Clozapine cause significant gain.'
  },
  {
    id: '356',
    recall: 'MOST WEIGHT NEUTRAL ANTIPSYCHOTIC ABILIFY',
    question: 'Which antipsychotic is MOST weight-neutral?',
    options: ['Zyprexa', 'Clozapine', 'Abilify', 'Seroquel'],
    correctAnswer: 2,
    rationale: 'Abilify is one of the most weight-neutral atypicals.'
  },
  {
    id: '357',
    recall: 'MARITAL CONFLICT DEPRESSION SHORT TERM IPT',
    question: 'A client with depression related to marital conflict prefers short-term therapy (3–4 months). Best choice?',
    options: ['Exposure therapy', 'Interpersonal therapy', 'Psychodynamic therapy', 'EMDR'],
    correctAnswer: 1,
    rationale: 'Interpersonal therapy (IPT) is time-limited and focuses on relationship issues.'
  },
  {
    id: '358',
    recall: 'ALZHEIMER MMSE 27 TO 26 TYPICAL PROGRESSION',
    question: 'A patient diagnosed with Alzheimer\'s scores 27 last year and 26 this year on MMSE. Interpretation?',
    options: ['Severe dementia', 'Misdiagnosis', 'Progression consistent with Alzheimer\'s disease', 'Rapid decline requiring hospitalization'],
    correctAnswer: 2,
    rationale: 'A 1-point annual decline is typical in mild Alzheimer\'s disease.'
  },
  {
    id: '359',
    recall: 'FIRST PSYCHOTIC EPISODE INVEGA FIRST LINE',
    question: 'What is first-line pharmacologic treatment for a first episode of psychosis?',
    options: ['Haldol', 'Thorazine', 'Celexa', 'Invega'],
    correctAnswer: 3,
    rationale: 'Second-generation antipsychotics like Invega have fewer EPS effects than older FGAs.'
  },
  {
    id: '360',
    recall: 'AFTER EPS INCREASED RISK TARDIVE DYSKINESIA',
    question: 'A patient with EPS is at increased risk for developing:',
    options: ['OCD', 'Tardive dyskinesia', 'PTSD', 'Hypothyroidism'],
    correctAnswer: 1,
    rationale: 'Past EPS increases TD risk, especially with dopamine-blocking agents.'
  },
  {
    id: '361',
    recall: 'PARKINSON SYMPTOMS NIGROSTRIATAL DOPAMINE DEPLETION',
    question: 'Parkinson-like side effects from antipsychotics are primarily due to:',
    options: ['Excess serotonin', 'Dopamine depletion in the nigrostriatal pathway', 'Excess norepinephrine', 'Increased GABA'],
    correctAnswer: 1,
    rationale: 'Dopamine blockade disrupts the movement pathway, producing EPS.'
  },
  {
    id: '362',
    recall: 'PARKINSONISM ACETYLCHOLINE IMBALANCE EXCESSIVE',
    question: 'In antipsychotic-induced Parkinsonism, which neurotransmitter becomes relatively excessive?',
    options: ['Glutamate', 'Acetylcholine', 'Serotonin', 'Dopamine'],
    correctAnswer: 1,
    rationale: 'Dopamine decreases → relative acetylcholine excess → Parkinsonian symptoms.'
  },
  {
    id: '363',
    recall: 'FOSTER CHILD ISOLATION AUTISM SPECTRUM DISORDER',
    question: 'A foster child shows isolation and limited interaction. Most likely diagnosis?',
    options: ['RAD', 'ADHD', 'Autism spectrum disorder', 'OCD'],
    correctAnswer: 2,
    rationale: 'Social withdrawal, poor response, and limited engagement suggest ASD.'
  },
  {
    id: '364',
    recall: 'PGE1 ALPROSTADIL RAPID ABSORPTION',
    question: 'Patient education for PGE1 (Alprostadil) includes:',
    options: ['Absorbs slowly', 'Absorbs gradually', 'Absorbs rapidly', 'Does not absorb systemically'],
    correctAnswer: 2,
    rationale: 'Prostaglandin E1 used for erectile dysfunction is rapidly absorbed.'
  },
  {
    id: '365',
    recall: 'PGE1 INJECTION ADMINISTERED SLOWLY',
    question: 'How should PGE1 be administered?',
    options: ['Rapid injection', 'Slowly injected into penis/urethra', 'Subcutaneous only', 'Taken orally'],
    correctAnswer: 1,
    rationale: 'Absorption is rapid, but administration must be slow to prevent pain and tissue injury.'
  },
  {
    id: '366',
    recall: 'SURGEON ETHICAL TEACH ALL PATIENTS EQUAL EDUCATION',
    question: 'A surgeon wants to educate "certain" patients only about pre-op medication risks. Ethically, the NP should emphasize:',
    options: ['Only high-risk patients get counseling', 'All patients must receive equal education', 'No education is required', 'Delegate to family'],
    correctAnswer: 1,
    rationale: 'Justice and informed consent require equal education for all patients.'
  },
  {
    id: '367',
    recall: 'HOMICIDAL IDEATION BURN HOUSE NOTIFY STAFF LAW',
    question: 'A patient says the group home is poisoning him and he plans to burn the house down. Best response?',
    options: ['Challenge his beliefs', 'Notify group home staff and law enforcement immediately', 'Reassure him', 'Distract him'],
    correctAnswer: 1,
    rationale: 'Imminent homicidal intent → duty to protect + law enforcement notification.'
  },
  {
    id: '368',
    recall: 'NATIVE AMERICAN SUICIDE NATURAL BALANCE WORLDVIEW',
    question: 'A 19-year-old Native American completes suicide. A cultural factor contributing may be:',
    options: ['High dopamine levels', 'Suicide fully encouraged', 'A worldview where death is connected to nature/balance', 'No spiritual beliefs'],
    correctAnswer: 2,
    rationale: 'Spiritual connection to nature + historical trauma influence suicide risk.'
  },
  {
    id: '369',
    recall: 'AUTISTIC NOT RESPOND NAME MIRROR NEURON DEFICIT',
    question: 'Failure to respond to name in autism is associated with dysfunction of:',
    options: ['Amygdala', 'Mirror neuron system', 'Hypothalamus', 'Brainstem'],
    correctAnswer: 1,
    rationale: 'Mirror neuron dysfunction affects social attention and response.'
  },
  {
    id: '370',
    recall: 'MEDICATION WITHOUT CONSENT INFORMED CONSENT VIOLATED',
    question: 'NP assesses a patient, chooses a medication, and faxes it to the pharmacy without patient agreement. Which right is violated?',
    options: ['Confidentiality', 'Informed consent', 'Beneficence', 'Fidelity'],
    correctAnswer: 1,
    rationale: 'Patients must agree to treatment before prescriptions are issued.'
  },
  {
    id: '371',
    recall: 'HUNTINGTON DISEASE GENETIC RISK 50 PERCENT',
    question: 'A boy fears he inherited Huntington\'s disease after his father died from it. NP should explain:',
    options: ['It cannot be inherited', 'He has 25–50% genetic risk', 'Genetic testing is prohibited', 'Children cannot develop concern'],
    correctAnswer: 1,
    rationale: 'Huntington\'s is autosomal dominant → 50% risk; education reduces anxiety.'
  },
  {
    id: '372',
    recall: 'FRONTAL CORTEX EXECUTIVE FUNCTIONING DORSOLATERAL',
    question: 'Which frontal cortex region is responsible for executive functioning?',
    options: ['Orbitofrontal', 'Dorsolateral', 'Parietal', 'Occipital'],
    correctAnswer: 1,
    rationale: 'Dorsolateral PFC manages planning, working memory, and decision-making.'
  },
  {
    id: '373',
    recall: 'GREATEST SUICIDE RISK ASIAN MALE 65 CHRONIC SI',
    question: 'Who is at highest suicide risk?',
    options: ['Asian female 65+ with chronic SI', 'Asian male 65+ with chronic SI', 'Asian teen female', 'White male age 25'],
    correctAnswer: 1,
    rationale: 'Elderly males have the highest suicide completion rates.'
  }
]