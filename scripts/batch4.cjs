// Batch 4: Remove duplicates 163, 166, 185, 191
// 40 items - 4 duplicates = 36 unique (IDs 132-167)

const batch4 = `  {
    id: '132',
    recall: 'THOUGHT CONTENT',
    question: 'Which MSE category includes suicidal ideation, homicidal ideation, paranoia, and delusions?',
    options: ['Appearance.', 'Cognition.', 'Thought content.', 'Thought process.'],
    correctAnswer: 2,
    rationale: 'Thought content: "what" patient thinks (SI/HI, delusions, obsessions); process: "how" they think.'
  },
  {
    id: '133',
    recall: 'THOUGHT PROCESS',
    question: 'Which MSE domain includes tangentiality, circumstantiality, flight of ideas, and perseveration?',
    options: ['Thought content.', 'Thought process.', 'Judgment.', 'Insight.'],
    correctAnswer: 1,
    rationale: 'Thought process: form/organization of thinking (tangential, circumstantial, loose, blocked).'
  },
  {
    id: '134',
    recall: 'CHILD MASTURBATING',
    question: 'Child masturbates frequently with no distress or trauma indicators. Assessment?',
    options: ['Sexual abuse.', 'Normal phallic stage development.', 'Conduct disorder.', 'Oppositional behavior.'],
    correctAnswer: 1,
    rationale: 'Ages 3-6: Freud phallic stage; normal genital curiosity. Concerning if excessive, coercive, painful, or trauma signs present.'
  },
  {
    id: '135',
    recall: 'FORMAL OPERATIONAL STAGE',
    question: 'Child in Piaget formal operational stage can BEST complete which task?',
    options: ['Sorting shapes by color.', 'Pretend play with dolls.', 'Understanding conservation of volume.', 'Designing science experiment with hypothesis testing.'],
    correctAnswer: 3,
    rationale: 'Formal operational (age 12+): abstract reasoning, hypothetical thinking, scientific problem-solving.'
  },
  {
    id: '136',
    recall: 'FRONTAL LOBE PERSONALITY',
    question: 'Damage to frontal lobe most likely causes disturbances in:',
    options: ['Visual processing.', 'Personality and behavior regulation.', 'Heart rate and breathing.', 'Sensory discrimination.'],
    correctAnswer: 1,
    rationale: 'Frontal lobe: personality, impulse control, social behavior, planning. Damage causes disinhibition, apathy, personality changes.'
  },
  {
    id: '137',
    recall: 'CEREBELLUM',
    question: 'Damage to cerebellum most likely causes:',
    options: ['Impaired judgment and impulsivity.', 'Ataxia and impaired coordination.', 'Visual field deficits.', 'Aphasia.'],
    correctAnswer: 1,
    rationale: 'Cerebellum: balance, motor coordination, gait. Damage causes ataxia, tremor, wide-based gait.'
  },
  {
    id: '138',
    recall: 'IV ATIVAN VS IM',
    question: 'Highly anxious, tachycardic patient with elevated BP in ER. Most appropriate intervention?',
    options: ['IM Ativan.', 'IV Ativan.', 'Oral Ativan.', 'Wait and reassess.'],
    correctAnswer: 1,
    rationale: 'IV lorazepam: fastest onset, allows titration for rapid stabilization in autonomic hyperarousal. (FDA)'
  },
  {
    id: '139',
    recall: 'FIBROMYALGIA MEDICATION',
    question: 'Most appropriate medication class for fibromyalgia?',
    options: ['Benzodiazepines.', 'Opioids.', 'Tricyclic antidepressants.', 'Antipsychotics.'],
    correctAnswer: 2,
    rationale: 'TCAs (amitriptyline), SNRIs (duloxetine), gabapentinoids evidence-based for fibromyalgia. Avoid benzos/opioids.'
  },
  {
    id: '140',
    recall: 'BRIEF SUPPORTIVE THERAPY',
    question: 'Patient in acute crisis after job loss with severe anxiety. Best immediate approach?',
    options: ['Long-term psychodynamic therapy.', 'Brief supportive therapy.', 'Exposure therapy.', 'Interpersonal psychotherapy.'],
    correctAnswer: 1,
    rationale: 'Crisis intervention: stabilization, reassurance, immediate coping support, not long-term exploration.'
  },
  {
    id: '141',
    recall: 'ANTIPSYCHOTIC MONITORING',
    question: 'Essential monitoring for patient on atypical antipsychotics?',
    options: ['TSH and B12.', 'Lipid panel, fasting glucose/A1C, and weight.', 'CK and prolactin only.', 'CBC only.'],
    correctAnswer: 1,
    rationale: 'Metabolic monitoring: baseline, 3 months, then annually: weight, BMI, waist, glucose, lipids. (APA)'
  },
  {
    id: '142',
    recall: 'TRENDELENBURG SIGN',
    question: 'Patient demonstrates positive Trendelenburg sign during gait. PMHNP should:',
    options: ['Prescribe benzodiazepine.', 'Reassure patient it is benign.', 'Refer to orthopedics or physical therapy.', 'Order head CT.'],
    correctAnswer: 2,
    rationale: 'Trendelenburg gait: gluteus medius weakness/hip abductor dysfunction; requires orthopedic/rehab evaluation.'
  },
  {
    id: '143',
    recall: 'CHILD DISCLOSURE',
    question: 'Child discloses cousin "plays with her in this way." PMHNP first action?',
    options: ['Ignore unless physical injury.', 'Explore with cousin present.', 'Involve parent and assess for possible abuse.', 'Tell child to avoid cousin.'],
    correctAnswer: 2,
    rationale: 'Unclear sexualized interaction: parental involvement, safety assessment, possible mandated reporting.'
  },
  {
    id: '144',
    recall: 'SODOMIZED CHILD',
    question: 'Child reports being sodomized by brother. Priority action?',
    options: ['Encourage family mediation.', 'Schedule family meeting with both.', 'Ensure child not left alone with brother and initiate mandated reporting.', 'Ask brother to apologize.'],
    correctAnswer: 2,
    rationale: 'Child sexual abuse: immediate safety, separation from perpetrator, mandated reporting. (CDC)'
  },
  {
    id: '145',
    recall: 'SET LIMITS',
    question: 'Patient becomes verbally aggressive, disrespectful, lashing out. Most appropriate intervention?',
    options: ['Ignore behavior.', 'Confront angrily.', 'Set clear behavioral limits.', 'Discharge immediately.'],
    correctAnswer: 2,
    rationale: 'Limit-setting maintains safety, structure, therapeutic boundaries during escalation.'
  },
  {
    id: '146',
    recall: 'THERAPEUTIC COMMUNICATION',
    question: 'Therapeutic technique: "Did I say something to upset you?"',
    options: ['Giving approval.', 'Confrontation.', 'Seeking clarification.', 'Minimizing.'],
    correctAnswer: 2,
    rationale: 'Clarification explores feelings/reactions without judgment; validates patient experience.'
  },
  {
    id: '147',
    recall: 'ACT VS RECOVERY MODEL',
    question: 'Statement correctly differentiating ACT from Recovery Model?',
    options: ['ACT focuses on hope; Recovery focuses on case management.', 'Recovery stresses integrated services; ACT emphasizes self-actualization.', 'ACT is integrated multidisciplinary service; Recovery emphasizes hope, purpose, empowerment.', 'Both use identical principles.'],
    correctAnswer: 2,
    rationale: 'ACT: intensive, integrated, community-based services. Recovery: hope, empowerment, self-direction, meaning. (SAMHSA)'
  },
  {
    id: '148',
    recall: 'SCHIZOPHRENIFORM TRANSITION',
    question: 'Schizophreniform patient showing persistent symptoms suggesting schizophrenia transition. Next step?',
    options: ['Wait another month.', 'Refer to mental health social worker for case management.', 'Enroll in group exercise only.', 'Discontinue all treatment.'],
    correctAnswer: 1,
    rationale: 'Early coordinated specialty care: case management, psychoeducation, social support improve outcomes.'
  },
  {
    id: '149',
    recall: 'ASD VS ADJUSTMENT DISORDER',
    question: 'Statement distinguishing acute stress disorder from adjustment disorder?',
    options: ['ASD symptoms last ≥6 months.', 'Adjustment disorder requires trauma.', 'ASD occurs after trauma, lasts 3 days-1 month; adjustment follows stressor, lasts ≤6 months.', 'Adjustment includes dissociation; ASD never does.'],
    correctAnswer: 2,
    rationale: 'ASD: trauma-based, 3 days to 1 month. Adjustment: non-traumatic stressor, within 3 months, ≤6 months duration. (DSM-5-TR)'
  },
  {
    id: '150',
    recall: 'PARKINSON LIKE SYMPTOMS',
    question: 'Patient on antipsychotics develops Parkinson-like symptoms. Mechanism?',
    options: ['Excess serotonin.', 'Dopamine depletion due to D2 blockade.', 'Excess acetylcholine.', 'Glutamate deficiency.'],
    correctAnswer: 1,
    rationale: 'Antipsychotics block D2 receptors causing relative dopamine depletion; treat with anticholinergics (benztropine). (FDA)'
  },
  {
    id: '151',
    recall: 'PCP FALSE POSITIVE',
    question: 'UDS positive for PCP but patient denies use. Which medication causes false positive?',
    options: ['Zoloft.', 'Effexor (venlafaxine).', 'Lithium.', 'Lexapro.'],
    correctAnswer: 1,
    rationale: 'Venlafaxine/metabolite ODV triggers false PCP immunoassays. Also: bupropion→amphetamines, trazodone→amphetamines.'
  },
  {
    id: '152',
    recall: 'UNILATERAL WEAKNESS',
    question: 'Unilateral weakness with negative stroke workup. Brain region most associated?',
    options: ['Cerebellum.', 'Motor cortex (frontal lobe).', 'Occipital lobe.', 'Hippocampus.'],
    correctAnswer: 1,
    rationale: 'Unilateral weakness: contralateral motor cortex involvement (primary motor strip, frontal lobe).'
  },
  {
    id: '153',
    recall: '2 YEAR OLD LEAD',
    question: '2-year-old recently moved, presents with irritability. Most appropriate first step?',
    options: ['Begin psychotherapy.', 'Assess serum lead levels.', 'Start stimulant medication.', 'Refer for autism testing.'],
    correctAnswer: 1,
    rationale: 'Behavior changes + recent move: possible older housing lead exposure causing irritability, developmental delay. (CDC)'
  },
  {
    id: '154',
    recall: 'AUTISM 22 MONTH OLD',
    question: '22-month-old: no speech, avoids eye contact, no smile, lines up toys. Most likely diagnosis?',
    options: ['Childhood language disorder.', 'Autism spectrum disorder.', 'Intellectual disability.', 'Reactive attachment disorder.'],
    correctAnswer: 1,
    rationale: 'Early ASD signs: no social smile, poor eye contact, no joint attention, repetitive lining-up behavior. (DSM-5-TR)'
  },
  {
    id: '155',
    recall: 'LITHIUM INDOCIN LAMICTAL',
    question: 'Patient on lithium and lamotrigine starts indomethacin. PMHNP concern?',
    options: ['Lamictal toxicity.', 'Lithium toxicity.', 'Rash on chest.', 'Nausea only.'],
    correctAnswer: 1,
    rationale: 'NSAIDs reduce renal lithium clearance causing dangerous toxicity; avoid combination. (FDA)'
  },
  {
    id: '156',
    recall: 'ZIMBABWE THINKING TOO MUCH',
    question: 'Zimbabwean patient reports "thinking too much." Most appropriate interpretation?',
    options: ['Delusions of thought broadcasting.', 'Cognitive decline.', 'Anxiety or stress-related condition.', 'Manic flight of ideas.'],
    correctAnswer: 2,
    rationale: 'African cultural idiom: "thinking too much" describes anxiety, worry, somatic stress; not psychosis.'
  },
  {
    id: '157',
    recall: 'ORBITOFRONTAL IMPULSIVITY',
    question: 'Impaired impulse control most associated with dysfunction in:',
    options: ['Occipital lobe.', 'Orbitofrontal cortex.', 'Hippocampus.', 'Medulla.'],
    correctAnswer: 1,
    rationale: 'Orbitofrontal cortex: inhibition, decision-making, social behavior. Damage causes impulsivity.'
  },
  {
    id: '158',
    recall: 'CLOCK DRAWING EXECUTIVE',
    question: 'Clock-drawing test impairment most associated with:',
    options: ['Temporal lobe.', 'Dorsolateral prefrontal cortex.', 'Brainstem.', 'Occipital cortex.'],
    correctAnswer: 1,
    rationale: 'Clock-drawing tests executive function (planning, organization): dorsolateral prefrontal cortex.'
  },
  {
    id: '159',
    recall: 'ATIVAN THEN GEODON',
    question: 'Severely agitated patient received Ativan 2mg with no improvement. Next step?',
    options: ['Repeat Ativan 2mg orally.', 'Provide supportive therapy.', 'Administer IM ziprasidone (Geodon).', 'Discharge patient.'],
    correctAnswer: 2,
    rationale: 'Benzodiazepine failure: IM atypical antipsychotic (Geodon, Zyprexa) appropriate. Avoid IM Zyprexa+benzo combo. (FDA)'
  },
  {
    id: '160',
    recall: 'MAOI WASHOUT',
    question: 'How long to wait after stopping MAOI before initiating SSRI?',
    options: ['3 days.', '1 week.', '2 weeks.', '6 weeks.'],
    correctAnswer: 2,
    rationale: 'MAOI washout: 14 days prevents serotonin syndrome. Fluoxetine requires 5-6 weeks due to long half-life. (FDA)'
  },
  {
    id: '161',
    recall: 'GENDER DYSPHORIA ADOLESCENT',
    question: '15-year-old expresses gender dysphoria, asks not to tell parents. Best response?',
    options: ['Inform parents immediately.', 'Respect confidentiality and explore feelings.', 'Tell her she cannot choose until adulthood.', 'Ask parents to be present.'],
    correctAnswer: 1,
    rationale: 'Adolescent confidentiality protected unless safety risk; gender identity discussion confidential. Gender-affirming care.'
  },
  {
    id: '162',
    recall: 'ENCOPRESIS',
    question: 'Child presents with encopresis. First step?',
    options: ['Punish child for accidents.', 'Start stimulant laxatives immediately.', 'Assess parent understanding of condition.', 'Refer for behavioral therapy only.'],
    correctAnswer: 2,
    rationale: 'Parents often misunderstand encopresis; education and knowledge assessment required before intervention.'
  },
  {
    id: '163',
    recall: 'PTSD CORE SYMPTOMS',
    question: 'Core symptom cluster of PTSD?',
    options: ['Euphoria.', 'Intrusive memories and nightmares.', 'Grandiosity.', 'Elevated libido.'],
    correctAnswer: 1,
    rationale: 'PTSD clusters: intrusion (flashbacks, nightmares), avoidance, negative mood/cognition, hyperarousal. (DSM-5-TR)'
  },
  {
    id: '164',
    recall: 'BIPOLAR MANIA',
    question: 'Patient: decreased sleep, pressured speech, elevated mood, impulsive spending. Diagnosis?',
    options: ['Generalized anxiety disorder.', 'Bipolar I disorder, manic episode.', 'Schizoid personality disorder.', 'Major depressive disorder.'],
    correctAnswer: 1,
    rationale: 'Mania hallmarks: elevated mood, decreased need for sleep, pressured speech, impulsive/risky behavior. (DSM-5-TR)'
  },
  {
    id: '165',
    recall: 'AUTONOMY',
    question: 'Patient states "No one ever asks me what I want." Which ethical principle?',
    options: ['Justice.', 'Autonomy.', 'Nonmaleficence.', 'Fidelity.'],
    correctAnswer: 1,
    rationale: 'Autonomy: patient participation in decision-making, respect for preferences, informed consent.'
  },
  {
    id: '166',
    recall: 'AUTISM CRITERIA',
    question: 'DSM-5 criteria for Autism Spectrum Disorder?',
    options: ['Delusions, hallucinations, disorganized speech.', 'Social communication deficits AND restricted/repetitive behaviors.', 'Memory loss and executive dysfunction.', 'Motor tics and vocal tics.'],
    correctAnswer: 1,
    rationale: 'ASD requires TWO domains: (1) social communication deficits AND (2) restricted/repetitive behaviors. (DSM-5-TR)'
  },
  {
    id: '167',
    recall: 'BULIMIA VS ANOREXIA',
    question: 'Statement differentiating bulimia from anorexia?',
    options: ['Bulimia includes binge eating without compensatory behaviors.', 'Anorexia patients maintain normal weight.', 'Bulimia: normal/overweight BMI; anorexia: significantly low weight.', 'Anorexia involves binge eating exclusively.'],
    correctAnswer: 2,
    rationale: 'Key: anorexia=underweight; bulimia=normal/overweight; binge eating disorder=bingeing without compensation. (DSM-5-TR)'
  }`;

console.log(batch4);
