const fs = require('fs');

// Read current questions
const allQuestions = JSON.parse(fs.readFileSync('questions.json', 'utf8'));

// Enhanced questions 26-100 from agent
const enhanced = [
  {
    "id": "26",
    "recall": "PT ON RISPERDAL 10 MONTHS... STARTED REGLAN... BE CAREFUL ABOUT? TD / EPS",
    "domain": "Scientific Foundation",
    "question": "A 42-year-old patient with schizophrenia has been stable on risperidone 4 mg daily for 10 months. The patient's primary care provider recently prescribed metoclopramide (Reglan) for gastroparesis. What adverse effect should the PMHNP monitor most closely?",
    "options": [
      "Acute renal failure requiring dialysis",
      "Extrapyramidal symptoms and tardive dyskinesia",
      "Malignant hypertension",
      "Excessive sedation and respiratory depression"
    ],
    "correctAnswer": 1,
    "rationale": "Both risperidone (second-generation antipsychotic) and metoclopramide (dopamine D2 antagonist) block dopamine receptors, creating additive risk for extrapyramidal symptoms (EPS) and tardive dyskinesia (TD). The FDA requires black box warnings for both medications regarding TD risk. Option B is correct. Option A is not associated with this drug combination. Option C is not a primary concern with concurrent dopamine antagonists. Option D, while both drugs can cause sedation, is not the most serious concern compared to potentially irreversible TD. Monitor closely with AIMS assessments. (FDA Black Box Warnings, Stahl's Essential Psychopharmacology)"
  },
  {
    "id": "27",
    "recall": "SSRI AND PANTOPRAZOLE EFFECT",
    "domain": "Scientific Foundation",
    "question": "A 58-year-old patient taking citalopram 40 mg daily for major depression is started on pantoprazole for gastroesophageal reflux disease. What adverse effect should the PMHNP monitor for with this drug combination?",
    "options": [
      "Hyponatremia and increased SSRI levels",
      "Serotonin syndrome",
      "Peptic ulcer disease",
      "Decreased antidepressant efficacy"
    ],
    "correctAnswer": 0,
    "rationale": "Proton pump inhibitors (PPIs) like pantoprazole inhibit CYP2C19, which metabolizes citalopram, potentially increasing SSRI levels. Additionally, both SSRIs and PPIs independently increase the risk of hyponatremia through SIADH (syndrome of inappropriate antidiuretic hormone secretion). Option A is correct. Option B is unlikely with this combination as pantoprazole does not have serotonergic activity. Option C is prevented, not caused, by PPIs. Option D is incorrect as levels may increase, not decrease. Monitor serum sodium levels, especially in elderly patients. (FDA Prescribing Information, Clinical Pharmacology)"
  },
  {
    "id": "28",
    "recall": "PT ON LITHIUM... WORRIED ABOUT? 4+ PROTEIN",
    "domain": "Advanced Practice Skills",
    "question": "A 35-year-old patient with bipolar disorder on lithium 900 mg daily presents for a routine follow-up. Urinalysis reveals 4+ proteinuria. What assessment should the PMHNP prioritize immediately?",
    "options": [
      "Liver function tests",
      "Renal function (BUN, creatinine, GFR)",
      "Thyroid-stimulating hormone",
      "Electrocardiogram"
    ],
    "correctAnswer": 1,
    "rationale": "Proteinuria (4+) is a significant indicator of lithium-induced nephrotoxicity, which can progress to chronic kidney disease. Lithium is renally excreted and can cause interstitial nephritis, nephrogenic diabetes insipidus, and tubular damage. Option B is correct as immediate assessment of renal function (BUN, creatinine, GFR) is essential. Option A is not relevant to lithium monitoring. Option C is important for lithium monitoring but not the priority with proteinuria. Option D is not indicated by proteinuria. The PMHNP should check lithium levels, consider dose reduction or discontinuation, and refer to nephrology if indicated. (FDA Prescribing Information, APA Practice Guidelines)"
  },
  {
    "id": "29",
    "recall": "PREGNANT WOMEN ON ZOLOFT, ACCUTANE... D/C ACCUTANE",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "A 24-year-old woman at 6 weeks gestation presents to the clinic. She is currently taking sertraline 100 mg daily for depression and isotretinoin (Accutane) for acne. What is the PMHNP's priority action?",
    "options": [
      "Discontinue sertraline immediately",
      "Discontinue isotretinoin immediately and provide contraception counseling",
      "Discontinue both medications immediately",
      "Continue both medications as prescribed"
    ],
    "correctAnswer": 1,
    "rationale": "Isotretinoin (Accutane) is FDA Pregnancy Category X and is a severe teratogen causing major craniofacial, cardiac, thymic, and CNS malformations with high risk of spontaneous abortion. Immediate discontinuation is critical. Option B is correct. Option A is inappropriate as sertraline is generally considered safer in pregnancy (Category C, though categories are no longer used, the risk profile remains well-studied). Abrupt SSRI discontinuation can cause withdrawal and worsen maternal mental health. Option C is unnecessary as sertraline may provide more benefit than risk. Option D is dangerous due to isotretinoin exposure. The iPLEDGE program requires two forms of contraception due to these severe risks. (FDA Black Box Warning, ACOG Guidelines)"
  },
  {
    "id": "30",
    "recall": "PHOSPHODIESTERASE5 INHIBITORS... ABSORBED RAPIDLY",
    "domain": "Scientific Foundation",
    "question": "A 65-year-old male patient asks the PMHNP about the onset of action for sildenafil (Viagra) prescribed for erectile dysfunction. What is the correct patient education?",
    "options": [
      "Takes 4-6 hours to reach full effect",
      "Works within 30-60 minutes, faster on an empty stomach",
      "Must be taken daily for 2 weeks before effectiveness",
      "Works immediately within 5-10 minutes of administration"
    ],
    "correctAnswer": 1,
    "rationale": "Phosphodiesterase-5 (PDE-5) inhibitors like sildenafil are rapidly absorbed with peak plasma concentrations reached in approximately 30-60 minutes. Option B is correct. High-fat meals delay absorption and reduce peak concentrations. Option A is incorrect as the onset is much faster. Option C confuses sildenafil with daily-use medications like tadalafil 5 mg daily or other daily regimens. Option D overstates the rapidity of onset. The PMHNP should also counsel about contraindications with nitrates due to severe hypotension risk. (FDA Prescribing Information, Stahl's Essential Psychopharmacology)"
  },
  {
    "id": "31",
    "recall": "DESMOPRESSIN (DDAVP)... MAKES LESS URINE",
    "domain": "Scientific Foundation",
    "question": "A 9-year-old child with primary nocturnal enuresis is prescribed desmopressin (DDAVP). The PMHNP explains to the parents that the medication works by which mechanism?",
    "options": [
      "Increasing bladder capacity and compliance",
      "Decreasing urine production by enhancing renal water reabsorption",
      "Relaxing the detrusor muscle to prevent contractions",
      "Blocking alpha-adrenergic receptors in the bladder neck"
    ],
    "correctAnswer": 1,
    "rationale": "Desmopressin is a synthetic analog of antidiuretic hormone (ADH/vasopressin) that acts on renal V2 receptors to promote water reabsorption in the collecting ducts, thereby concentrating urine and reducing nocturnal urine volume. Option B is correct. Option A is not the mechanism of desmopressin. Option C describes anticholinergic medications like oxybutynin. Option D describes alpha-blockers used for urinary retention. The PMHNP should counsel about limiting fluid intake in the evening and monitoring for hyponatremia, a rare but serious adverse effect. (FDA Prescribing Information, AAP Clinical Practice Guidelines)"
  },
  {
    "id": "32",
    "recall": "TEENAGER WITH DKA LEAVE WITHOUT PSYCH EVAL... COLLABORATE WITH ER",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "A 16-year-old patient with type 1 diabetes presents to the emergency department with diabetic ketoacidosis (DKA). After stabilization, the patient demands to leave against medical advice. What is the PMHNP's priority action?",
    "options": [
      "Allow discharge with signed AMA form",
      "Collaborate with the emergency team to assess for suicide risk and psychiatric safety evaluation",
      "Call security to restrain the patient",
      "Immediately apply physical restraints"
    ],
    "correctAnswer": 1,
    "rationale": "Adolescents with diabetes and recurrent DKA require psychiatric evaluation as this may indicate insulin manipulation as a suicide attempt, eating disorder behaviors (diabulimia), treatment non-adherence due to depression, or family dysfunction. Option B is correct as safety assessment is essential. Option A is premature without psychiatric evaluation and capacity assessment. Options C and D are inappropriate and violate least restrictive principles. The PMHNP should assess mental status, suicidality, eating disorder symptoms, and family dynamics. Adolescents may lack capacity to refuse life-saving treatment. (APA Practice Guidelines, SAMHSA Trauma-Informed Care Principles)"
  },
  {
    "id": "33",
    "recall": "GIVING OFF LABEL MED TO A 10 YEAR OLD... FULL DISCLOSURE TO GUARDIAN",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "The PMHNP is considering prescribing an off-label medication to a 10-year-old patient. What ethical and legal requirement must be met before prescribing?",
    "options": [
      "Obtain FDA approval for the specific off-label use",
      "Provide full disclosure of risks, benefits, and FDA approval status with documented informed consent from guardian",
      "Obtain ethics committee approval and review",
      "No special action is required for off-label prescribing"
    ],
    "correctAnswer": 1,
    "rationale": "Off-label prescribing in pediatric patients requires full disclosure to the guardian about the medication's FDA approval status (or lack thereof for the specific indication/age group), discussion of risks and benefits, available alternatives, and documented informed consent. Option B is correct. Option A is incorrect as FDA approval is not required for off-label prescribing, which is legal and common in pediatric psychiatry. Option C is not typically required unless institutional policy mandates. Option D violates ethical informed consent principles. Many psychotropic medications lack pediatric FDA approval despite evidence-based use. (ANA Code of Ethics, FDA Guidance, Medical Liability Principles)"
  },
  {
    "id": "34",
    "recall": "KNOW SEROTONIN SYNDROME AND NMS LABS, SYMPTOMS AND TREATMENT",
    "domain": "Diagnosis and Treatment",
    "question": "A PMHNP is differentiating between neuroleptic malignant syndrome (NMS) and serotonin syndrome in an acutely ill patient. What clinical finding would most strongly suggest NMS over serotonin syndrome?",
    "options": [
      "Lead-pipe rigidity with bradykinesia and elevated creatine kinase",
      "Profuse diarrhea and hyperactive bowel sounds",
      "Markedly elevated creatine kinase with normal muscle tone",
      "Dilated pupils with spontaneous clonus"
    ],
    "correctAnswer": 0,
    "rationale": "NMS presents with lead-pipe rigidity, bradykinesia, altered mental status, hyperthermia, autonomic instability, and significantly elevated creatine kinase (often >1000). Option A is correct. Serotonin syndrome presents with hyperreflexia, clonus (especially ocular and inducible), myoclonus, hyperactive bowel sounds, diarrhea, mydriasis, and agitation. Option B describes serotonin syndrome. Option C is inconsistent as elevated CK in NMS occurs with severe rigidity. Option D describes serotonin syndrome. NMS develops over days with antipsychotic use; serotonin syndrome develops within hours of serotonergic agent exposure. Treatment: NMS requires immediate antipsychotic discontinuation, supportive care, dantrolene or bromocriptine; serotonin syndrome requires discontinuation of serotonergic agents, benzodiazepines, cyproheptadine. (DSM-5-TR, Stahl's Essential Psychopharmacology)"
  },
  {
    "id": "35",
    "recall": "PERSON WITH EPS WILL MOST LIKELY EXPERIENCE...",
    "domain": "Scientific Foundation",
    "question": "A patient who experiences acute extrapyramidal symptoms (EPS) from an antipsychotic has an increased risk for developing which long-term complication?",
    "options": [
      "Tardive dyskinesia",
      "Neuroleptic malignant syndrome",
      "Seizure disorder",
      "Cerebrovascular accident"
    ],
    "correctAnswer": 0,
    "rationale": "Early acute EPS (dystonia, parkinsonism, akathisia) is a predictor and risk factor for later development of tardive dyskinesia (TD), a potentially irreversible movement disorder characterized by involuntary choreoathetoid movements, typically of the face, mouth, and tongue. Option A is correct. Patients sensitive to dopamine blockade in the nigrostriatal pathway are at higher risk for both acute EPS and chronic TD. Option B (NMS) is a rare, acute life-threatening reaction not predicted by EPS history. Options C and D are not directly related to EPS. The PMHNP should use AIMS assessments, consider switching to lower-risk antipsychotics, and use the lowest effective dose. (FDA Prescribing Information, APA Practice Guidelines)"
  },
  {
    "id": "36",
    "recall": "NATIVE AMERICAN PATIENT KEEPING HEALING STICK... STAFF DID NOT AGREE... TEACHES CULTURAL COMPETENCY",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "A Native American patient on an inpatient psychiatric unit requests to keep a traditional healing stick for spiritual practices. Several staff members object and want it removed. What is the PMHNP's most appropriate role?",
    "options": [
      "Enforce standard hospital policy and confiscate the item",
      "Educate staff about cultural competency and facilitate culturally appropriate care",
      "Transfer the patient to another facility",
      "Confiscate the object without explanation"
    ],
    "correctAnswer": 1,
    "rationale": "The PMHNP has a professional responsibility to promote cultural competency and humility among staff, recognizing that culturally significant healing objects and practices are integral to many patients' recovery and should be honored when safe. Option B is correct. The PMHNP should educate staff about the importance of respecting diverse healing traditions, assess safety concerns collaboratively, and advocate for the patient's cultural and spiritual needs within the therapeutic milieu. Option A violates cultural sensitivity. Option C is unnecessary and disruptive. Option D is disrespectful and damaging to therapeutic alliance. Culturally competent care improves outcomes and reduces health disparities. (ANA Code of Ethics, SAMHSA Cultural Competence Guidelines)"
  },
  {
    "id": "37",
    "recall": "HISPANIC PATIENT LOST PARENT... STOMACH ACHE... VALIDATE EXPERIENCE",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "A Hispanic patient presents with severe abdominal pain following the recent death of a parent. Physical examination and initial workup are unremarkable. What is the PMHNP's most culturally appropriate initial response?",
    "options": [
      "Immediate referral to gastroenterology",
      "Validate the somatic expression of grief and provide culturally informed bereavement support",
      "Dismiss the symptoms as psychosomatic",
      "Order abdominal CT scan and extensive imaging"
    ],
    "correctAnswer": 1,
    "rationale": "Many Hispanic/Latino cultures express psychological distress, including grief, through somatic symptoms—a culturally normative phenomenon. Conditions like 'susto' (fright sickness) and 'ataque de nervios' involve physical manifestations of emotional distress. Option B is correct as the PMHNP should validate the patient's experience, assess for culture-bound syndromes, provide culturally congruent grief support, and avoid premature extensive medical workup in the absence of red flags. Option A is premature without red flag symptoms. Option C is dismissive and damages therapeutic alliance. Option D exposes the patient to unnecessary radiation and cost. Cultural assessment should precede intervention. (DSM-5-TR Cultural Formulation, SAMHSA Guidelines)"
  },
  {
    "id": "38",
    "recall": "PART OF BRAIN RESPONSIBLE FOR IMPULSIVITY IN ADHD... PREFRONTAL CORTEX",
    "domain": "Scientific Foundation",
    "question": "When educating a family about the neurobiological basis of ADHD, which brain region should the PMHNP identify as primarily responsible for the impulsivity and executive dysfunction seen in the disorder?",
    "options": [
      "Cerebellum",
      "Prefrontal cortex",
      "Occipital lobe",
      "Brainstem"
    ],
    "correctAnswer": 1,
    "rationale": "The prefrontal cortex (PFC), particularly the dorsolateral and ventromedial regions, is responsible for executive functions including impulse control, attention regulation, working memory, planning, and decision-making. Neuroimaging studies consistently demonstrate structural and functional abnormalities in the PFC of individuals with ADHD, including reduced volume and decreased activation. Option B is correct. Option A (cerebellum) may show differences but is not the primary region for executive function. Option C processes visual information. Option D regulates autonomic functions. Stimulant medications enhance prefrontal dopamine and norepinephrine transmission, improving executive control. (DSM-5-TR, Stahl's Essential Psychopharmacology)"
  },
  {
    "id": "39",
    "recall": "EATING DISORDERS... ANOREXIA WT BMI 14.5 NEED HOSPITALIZATION",
    "domain": "Diagnosis and Treatment",
    "question": "A 17-year-old female with anorexia nervosa presents to the outpatient clinic with a BMI of 14.5, heart rate of 48 bpm, and orthostatic vital sign changes. What level of care should the PMHNP recommend?",
    "options": [
      "Inpatient medical hospitalization",
      "Outpatient therapy with weekly monitoring",
      "Intensive outpatient program only",
      "Observation at home with family support"
    ],
    "correctAnswer": 0,
    "rationale": "Medical hospitalization is indicated for anorexia nervosa when BMI is less than 15 (or less than 75% ideal body weight), particularly with physiological instability including bradycardia (HR <50 bpm), orthostatic instability, hypothermia, or electrolyte abnormalities. This patient meets multiple criteria with BMI 14.5, bradycardia, and orthostatic changes indicating cardiovascular compromise. Option A is correct. Option B is inadequate given medical instability. Option C lacks medical monitoring capacity. Option D is dangerous given cardiac risk. Other hospitalization criteria include acute suicidality, rapid weight loss, and purging-related complications. The priority is medical stabilization before psychiatric treatment. (APA Practice Guidelines for Eating Disorders)"
  },
  {
    "id": "40",
    "recall": "AUTISTIC CHILD NOT FOLLOWING INSTRUCTION, MIRROR NEURON",
    "domain": "Scientific Foundation",
    "question": "A parent asks the PMHNP to explain why their child with autism spectrum disorder has difficulty with imitation and understanding others' emotions. The PMHNP explains that research suggests dysfunction in which neurobiological system?",
    "options": [
      "Mirror neuron system",
      "Dopamine reward pathway",
      "Serotonin system",
      "Glial cell activation"
    ],
    "correctAnswer": 0,
    "rationale": "The mirror neuron system, primarily located in the premotor cortex and inferior parietal lobule, is hypothesized to play a critical role in imitation, empathy, theory of mind, and social cognition. Dysfunction in this system has been proposed as a neurobiological mechanism contributing to the social and communication deficits observed in autism spectrum disorder (ASD). Option A is correct. Mirror neurons fire both when an individual performs an action and when they observe another performing the same action, facilitating social learning and empathy. Option B is more relevant to ADHD and reward processing. Option C relates to mood regulation. Option D is not specific to ASD social deficits. (Neuroscience Research, DSM-5-TR)"
  },
  {
    "id": "41",
    "recall": "PREVENT OSTEOPOROSIS... WEIGHT BEARING EXERCISE",
    "domain": "Advanced Practice Skills",
    "question": "The PMHNP is counseling a 55-year-old patient on long-term antipsychotic therapy about osteoporosis prevention. Which intervention is most effective for maintaining bone density?",
    "options": [
      "Swimming three times weekly",
      "Weight-bearing exercise such as walking or resistance training",
      "Prolonged bed rest with calcium supplementation",
      "Vitamin C supplementation alone"
    ],
    "correctAnswer": 1,
    "rationale": "Weight-bearing exercises (walking, jogging, dancing, resistance training) place mechanical stress on bones, stimulating osteoblast activity and increasing bone mineral density, thereby preventing osteoporosis. This is especially important for patients on antipsychotics who may have hyperprolactinemia-induced hypogonadism. Option B is correct. Option A (swimming) is low-impact and non-weight-bearing, providing cardiovascular but limited bone benefits. Option C promotes bone loss. Option D is insufficient; vitamin D and calcium are important but exercise is essential. The PMHNP should also monitor prolactin levels, vitamin D, and consider DEXA scans. (CDC Prevention Guidelines, APA Practice Guidelines)"
  },
  {
    "id": "42",
    "recall": "CLOCK DRAWING... RIGHT HEMISPHERE / PARIETAL",
    "domain": "Diagnosis and Treatment",
    "question": "During a cognitive assessment, a patient demonstrates significant difficulty with the clock drawing test, showing poor spatial organization and neglect of the left side. This finding most strongly suggests dysfunction in which brain region?",
    "options": [
      "Frontal lobe",
      "Right parietal lobe/hemisphere",
      "Temporal lobe",
      "Brainstem"
    ],
    "correctAnswer": 1,
    "rationale": "The clock drawing test assesses multiple cognitive domains including visuospatial construction, executive function, and praxis. The right parietal lobe, particularly the non-dominant hemisphere, is critical for visuospatial processing and spatial attention. Damage to this region produces constructional apraxia and hemispatial neglect (typically left-sided neglect with right hemisphere lesions). Option B is correct. Option A (frontal) impairment may show planning deficits but less visuospatial distortion. Option C is associated with memory and language. Option D controls basic life functions. Clock drawing is a sensitive screening tool for dementia, stroke, and other neurological conditions. (Neuropsychological Assessment Literature)"
  },
  {
    "id": "43",
    "recall": "META ANALYSES... LEVELS OF EVIDENCE",
    "domain": "Advanced Practice Skills",
    "question": "When evaluating research evidence to inform clinical practice, the PMHNP recognizes that which type of study design represents the highest level of evidence?",
    "options": [
      "Single randomized controlled trial (RCT)",
      "Systematic review and meta-analysis of RCTs",
      "Prospective cohort study",
      "Expert clinical opinion"
    ],
    "correctAnswer": 1,
    "rationale": "In the evidence-based practice hierarchy, systematic reviews and meta-analyses of multiple randomized controlled trials represent the highest level of evidence (Level I) because they synthesize results from multiple high-quality studies, increasing statistical power and generalizability. Option B is correct. The hierarchy descends: Level I (systematic reviews/meta-analyses), Level II (individual RCTs), Level III (controlled trials without randomization), Level IV (cohort/case-control studies), Level V (systematic reviews of qualitative/descriptive studies), Level VI (single qualitative/descriptive studies), Level VII (expert opinion). Option A is Level II. Option C is Level IV. Option D is Level VII. PMHNPs should use the highest available evidence to guide clinical decisions. (ANA Scope and Standards, Evidence-Based Practice Guidelines)"
  },
  {
    "id": "44",
    "recall": "CHILD ON AMPHETAMINE DEVELOPS TICS... SWITCH TO GUANFACINE",
    "domain": "Diagnosis and Treatment",
    "question": "An 8-year-old patient with ADHD has been taking mixed amphetamine salts for 3 months and develops new-onset motor tics. What is the PMHNP's most appropriate medication adjustment?",
    "options": [
      "Switch to methylphenidate",
      "Increase the amphetamine dose",
      "Switch to guanfacine or clonidine",
      "Add bupropion to the current regimen"
    ],
    "correctAnswer": 2,
    "rationale": "Stimulant medications can precipitate or exacerbate tics in susceptible individuals. When tics emerge during stimulant treatment, switching to a non-stimulant alternative is indicated. Guanfacine and clonidine are alpha-2 adrenergic agonists that effectively treat ADHD symptoms and have the additional benefit of reducing tic severity, making them ideal for comorbid ADHD and tic disorders. Option C is correct. Option A may still exacerbate tics as all stimulants carry this risk. Option B would worsen tics. Option D (bupropion) may also lower seizure threshold and is not first-line for tic-related concerns. Atomoxetine is another non-stimulant option. (AAP Clinical Practice Guidelines, FDA Prescribing Information)"
  },
  {
    "id": "45",
    "recall": "DEPRESSED LADY MARITAL CONFLICTS... 3 TO 4 MONTHS... INTERPERSONAL THERAPY",
    "domain": "Psychotherapy and Related Theories",
    "question": "A 38-year-old woman with major depression and significant marital conflict seeks psychotherapy. She prefers a time-limited, structured approach focused on improving her relationships. Which evidence-based therapy is most appropriate?",
    "options": [
      "Psychoanalysis",
      "Interpersonal Therapy (IPT)",
      "Dialectical Behavior Therapy (DBT)",
      "Prolonged Exposure Therapy"
    ],
    "correctAnswer": 1,
    "rationale": "Interpersonal Therapy (IPT) is a time-limited (typically 12-16 weeks), evidence-based psychotherapy for depression that focuses on four interpersonal problem areas: grief, role transitions, role disputes (including marital conflict), and interpersonal deficits. IPT helps patients improve communication patterns and resolve interpersonal problems that contribute to depression. Option B is correct. Option A is long-term and exploratory, not time-limited. Option C (DBT) is designed for borderline personality disorder and emotion dysregulation. Option D addresses PTSD and trauma. IPT has strong empirical support for major depression and is recommended in APA guidelines. (APA Practice Guidelines for Depression, Psychotherapy Evidence Base)"
  },
  {
    "id": "46",
    "recall": "YOUNG LADY CONCERNED ABOUT WEIGHT... WHICH MED? LAMICTAL",
    "domain": "Diagnosis and Treatment",
    "question": "A 22-year-old female with bipolar II disorder expresses significant concern about weight gain as a potential side effect of mood stabilizers. Which medication would be the most appropriate choice to minimize weight gain risk?",
    "options": [
      "Lithium carbonate",
      "Divalproex sodium (Depakote)",
      "Olanzapine (Zyprexa)",
      "Lamotrigine (Lamictal)"
    ],
    "correctAnswer": 3,
    "rationale": "Lamotrigine is a mood stabilizer particularly effective for bipolar depression and maintenance treatment that is weight-neutral with minimal metabolic side effects, making it ideal for patients concerned about weight gain. Option D is correct. Option A (lithium) causes moderate weight gain and metabolic effects. Option B (divalproex) causes significant weight gain, metabolic syndrome, and PCOS risk. Option C (olanzapine) causes the most weight gain of all antipsychotics along with severe metabolic effects. For bipolar II with predominant depression, lamotrigine is first-line. The PMHNP must educate about the rare but serious risk of Stevens-Johnson syndrome requiring slow titration. (APA Practice Guidelines for Bipolar Disorder, FDA Prescribing Information)"
  },
  {
    "id": "47",
    "recall": "BRAIN PARTS - AMYGDALA",
    "domain": "Scientific Foundation",
    "question": "When educating a patient about the neurobiological basis of anxiety and fear responses, the PMHNP should identify which brain structure as primarily responsible for processing fear, threat detection, and emotional memory?",
    "options": [
      "Amygdala",
      "Hippocampus",
      "Thalamus",
      "Prefrontal cortex"
    ],
    "correctAnswer": 0,
    "rationale": "The amygdala is an almond-shaped structure in the medial temporal lobe and a core component of the limbic system. It serves as the brain's threat detection system, processing fear, aggression, and emotional memory formation, particularly fear conditioning. The amygdala is hyperactive in anxiety disorders and PTSD. Option A is correct. Option B (hippocampus) is primarily involved in memory consolidation and spatial navigation. Option C (thalamus) is a sensory relay station. Option D (prefrontal cortex) regulates emotional responses and executive function but does not initiate fear responses. Many anxiolytic medications and therapies (CBT, exposure therapy) work by modulating amygdala hyperactivity. (Neuroscience, Stahl's Essential Psychopharmacology)"
  },
  {
    "id": "48",
    "recall": "20 YEARS OLD... \"CANNOT MAKE FRIEND\"... IDENTITY VS ROLE CONFUSION",
    "domain": "Psychotherapy and Related Theories",
    "question": "A 20-year-old patient states, \"I can't make friends and don't know who I am or what I want to do with my life.\" According to Erikson's developmental theory, this patient is struggling with which psychosocial stage?",
    "options": [
      "Industry vs. Inferiority",
      "Identity vs. Role Confusion",
      "Intimacy vs. Isolation",
      "Trust vs. Mistrust"
    ],
    "correctAnswer": 1,
    "rationale": "Erikson's Identity vs. Role Confusion stage (ages 12-18 years) involves developing a coherent sense of self, personal values, beliefs, and future direction. Failure to successfully navigate this stage results in role confusion—uncertainty about one's identity, values, and place in society. Option B is correct. Although this patient is 20 years old (typically Intimacy vs. Isolation stage, ages 18-40), the presenting symptoms of not knowing \"who I am\" and inability to form relationships suggest unresolved identity confusion that is impeding progression to intimacy. Identity formation is a prerequisite for mature intimate relationships per Erikson's sequential model. Options A (ages 6-12), C (young adulthood), and D (infancy) do not match the clinical presentation. (Erikson's Psychosocial Development Theory)"
  },
  {
    "id": "49",
    "recall": "LEAST WT GAIN ANTIPSYCHOTICS",
    "domain": "Diagnosis and Treatment",
    "question": "A 28-year-old patient with schizophrenia is concerned about metabolic side effects and weight gain. Which atypical antipsychotic has the lowest risk of weight gain and metabolic syndrome?",
    "options": [
      "Olanzapine (Zyprexa)",
      "Clozapine (Clozaril)",
      "Aripiprazole (Abilify)",
      "Risperidone (Risperdal)"
    ],
    "correctAnswer": 2,
    "rationale": "Among atypical antipsychotics, aripiprazole, ziprasidone, and lurasidone are considered weight-neutral or associated with minimal weight gain and have the lowest risk of metabolic syndrome. Aripiprazole's unique mechanism as a dopamine partial agonist contributes to its favorable metabolic profile. Option C is correct. Option A (olanzapine) and Option B (clozapine) cause the most significant weight gain and metabolic effects including diabetes and dyslipidemia. Option D (risperidone) causes moderate weight gain and hyperprolactinemia. The PMHNP should still monitor metabolic parameters (weight, BMI, waist circumference, fasting glucose, lipids) per APA guidelines even with lower-risk agents. (APA Practice Guidelines for Schizophrenia, FDA Prescribing Information)"
  },
  {
    "id": "50",
    "recall": "THERAPY FOR PTSD",
    "domain": "Psychotherapy and Related Theories",
    "question": "A 35-year-old military veteran with PTSD reports severe, recurrent nightmares about combat experiences that significantly impair sleep. Which evidence-based psychotherapy specifically targets trauma-related nightmares?",
    "options": [
      "Imagery Rehearsal Therapy (IRT)",
      "Cognitive Behavioral Therapy for Insomnia (CBT-I)",
      "Psychoanalytic therapy",
      "Supportive group therapy"
    ],
    "correctAnswer": 0,
    "rationale": "Imagery Rehearsal Therapy (IRT) is an evidence-based, cognitive-behavioral intervention specifically designed to treat trauma-related nightmares. IRT involves rescripting the nightmare while awake, rehearsing the new scenario, and changing the ending to reduce nightmare frequency and intensity. Option A is correct. Eye Movement Desensitization and Reprocessing (EMDR) and Cognitive Processing Therapy (CPT) also address trauma symptoms. Option B addresses general insomnia but not trauma-specific nightmares. Option C lacks empirical support for PTSD. Option D provides support but not nightmare-specific treatment. Prazosin (alpha-1 antagonist) may also be prescribed for trauma nightmares. (VA/DoD Clinical Practice Guidelines for PTSD, APA Practice Guidelines)"
  },
  {
    "id": "51",
    "recall": "ALCOHOL WITHDRAWAL HEPATIC",
    "domain": "Diagnosis and Treatment",
    "question": "A 52-year-old patient with alcohol use disorder and cirrhosis presents with moderate alcohol withdrawal symptoms (CIWA-Ar score 12). Which benzodiazepine is the safest choice for managing withdrawal in this patient with hepatic impairment?",
    "options": [
      "Diazepam (Valium)",
      "Lorazepam (Ativan)",
      "Chlordiazepoxide (Librium)",
      "Clonazepam (Klonopin)"
    ],
    "correctAnswer": 1,
    "rationale": "Lorazepam undergoes direct glucuronidation (phase II metabolism) rather than hepatic oxidation (phase I metabolism via CYP450 enzymes), making it the safest benzodiazepine choice in patients with liver disease. It has no active metabolites and has a shorter half-life, reducing accumulation risk. Option B is correct. Options A, C, and D undergo hepatic oxidation and have long-acting metabolites that accumulate in liver disease, increasing sedation and respiratory depression risk. The acronym LOT (Lorazepam, Oxazepam, Temazepam) identifies benzodiazepines safe in hepatic impairment. The PMHNP should use symptom-triggered dosing with CIWA-Ar protocol and monitor for complications. (ASAM Clinical Practice Guidelines, FDA Prescribing Information)"
  },
  {
    "id": "52",
    "recall": "CIWA SCORE BENZO",
    "domain": "Advanced Practice Skills",
    "question": "A patient in alcohol withdrawal has a CIWA-Ar (Clinical Institute Withdrawal Assessment for Alcohol-Revised) score of 12. What does this score indicate regarding benzodiazepine administration?",
    "options": [
      "No withdrawal symptoms, no treatment needed",
      "Mild to moderate withdrawal, administer PRN benzodiazepine",
      "Severe withdrawal requiring ICU admission",
      "The patient is in delirium tremens"
    ],
    "correctAnswer": 1,
    "rationale": "The CIWA-Ar scale ranges from 0-67 and guides symptom-triggered benzodiazepine dosing for alcohol withdrawal. Scores of 8-15 indicate mild to moderate withdrawal requiring PRN benzodiazepine administration. Option B is correct. Scores <8 require monitoring without medication. Scores >15 indicate severe withdrawal requiring scheduled dosing, close monitoring, and possible ICU admission. Scores >20 suggest risk for delirium tremens and seizures. The PMHNP should reassess CIWA-Ar every 1-4 hours initially, provide thiamine, folate, multivitamin, maintain hydration, and monitor for complications (seizures, DTs, Wernicke's encephalopathy). (ASAM Guidelines, Evidence-Based Protocols)"
  },
  {
    "id": "53",
    "recall": "8 YEARS OLD PLAY WITH TOYS (SEX)",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "During a play therapy session, an 8-year-old child demonstrates explicit sexual acts with anatomically correct dolls, including simulated intercourse. What is the PMHNP's immediate mandatory action?",
    "options": [
      "Schedule a parent conference to discuss findings",
      "Report to Child Protective Services per mandated reporting laws",
      "Ignore as normal developmental play",
      "Refer to outpatient therapy without reporting"
    ],
    "correctAnswer": 1,
    "rationale": "Sexualized play behaviors, particularly explicit sexual acts in prepubescent children, are significant indicators of possible sexual abuse and require immediate mandated reporting to Child Protective Services (CPS) or appropriate authorities. Healthcare providers, including PMHNPs, are mandated reporters who must report suspected child abuse. Option B is correct. While normative sexual curiosity exists in childhood (e.g., body exploration, questions), explicit sexual acts with detailed knowledge of adult sexual behavior are concerning. Option A delays necessary protective action. Option C is inappropriate as this behavior is not normative. Option D violates legal mandated reporting obligations. The PMHNP should document observations objectively, ensure child safety, and follow state reporting laws. (Child Abuse Prevention and Treatment Act, State Mandated Reporting Laws)"
  },
  {
    "id": "54",
    "recall": "TEGRETOL AND ERYTHROMYCIN",
    "domain": "Scientific Foundation",
    "question": "A patient stabilized on carbamazepine (Tegretol) 400 mg twice daily for bipolar disorder is prescribed erythromycin for a bacterial infection. What medication adjustment should the PMHNP anticipate?",
    "options": [
      "Decrease carbamazepine dose and monitor levels",
      "Increase carbamazepine dose",
      "Discontinue erythromycin and use alternative antibiotic",
      "No dose adjustment needed"
    ],
    "correctAnswer": 0,
    "rationale": "Erythromycin is a strong CYP3A4 inhibitor that will significantly increase carbamazepine levels by reducing its metabolism, potentially causing toxicity (ataxia, diplopia, nystagmus, sedation, nausea). Option A is correct—the PMHNP should decrease carbamazepine dose preemptively, monitor serum levels, and watch for toxicity signs. Option B would dangerously increase toxicity risk. Option C is reasonable if an alternative antibiotic is appropriate, but dose reduction is also acceptable with close monitoring. Option D is incorrect as a significant interaction will occur. Carbamazepine therapeutic range is 4-12 mcg/mL. Other CYP3A4 inhibitors include grapefruit juice, fluoxetine, and azole antifungals. (FDA Prescribing Information, Stahl's Essential Psychopharmacology)"
  },
  {
    "id": "55",
    "recall": "APPRECIATIVE INQUIRY",
    "domain": "Advanced Practice Skills",
    "question": "A PMHNP leading an organizational change initiative chooses to use Appreciative Inquiry as the framework. This approach focuses primarily on:",
    "options": [
      "Root cause analysis of system failures and errors",
      "Organizational strengths, successes, and what is working well",
      "Financial deficits and budget constraints",
      "Disciplinary procedures and performance improvement plans"
    ],
    "correctAnswer": 1,
    "rationale": "Appreciative Inquiry (AI) is a strengths-based organizational change model that focuses on discovering and amplifying what is working well rather than problem-solving deficits. The AI process uses the 4-D cycle: Discover (identify strengths), Dream (envision possibilities), Design (co-construct the future), and Destiny (sustain change). Option B is correct. This positive, collaborative approach contrasts with traditional deficit-based problem-solving. Option A represents traditional root cause analysis. Options C and D focus on problems rather than strengths. AI promotes engagement, innovation, and sustainable change in healthcare organizations. (Organizational Change Theory, Leadership Literature)"
  },
  {
    "id": "56",
    "recall": "RECOVERY MODEL",
    "domain": "Psychotherapy and Related Theories",
    "question": "The PMHNP is implementing a Recovery Model approach in clinical practice. What is the core principle that distinguishes this model from traditional medical models?",
    "options": [
      "Emphasis on medication adherence as primary outcome",
      "Hope, patient empowerment, and self-determination",
      "Provider-directed treatment planning and decision-making",
      "Focus on cure and elimination of mental illness"
    ],
    "correctAnswer": 1,
    "rationale": "The Recovery Model is a person-centered, hope-oriented framework that emphasizes patient empowerment, self-determination, personal growth, and meaningful life beyond symptom control. Recovery is defined as a personal journey of building a fulfilling life, not necessarily symptom elimination. Option B is correct. Key principles include hope, self-direction, individualized care, strengths-based approach, peer support, respect, and holistic wellness. Option A reflects a compliance-focused medical model. Option C contradicts the self-determination principle. Option D misunderstands recovery as cure rather than process. The Recovery Model shifts power from provider to patient and recognizes that people can live meaningful lives despite ongoing symptoms. (SAMHSA Recovery Principles, ANA Scope and Standards)"
  },
  {
    "id": "57",
    "recall": "FAMILY THERAPY: TRIANGULATION",
    "domain": "Psychotherapy and Related Theories",
    "question": "During family therapy, the PMHNP observes that when the parents argue, they consistently involve their teenage son to mediate or take sides. According to Bowen Family Systems Theory, this pattern is called:",
    "options": [
      "Triangulation",
      "Enmeshment",
      "Emotional mirroring",
      "Projective identification"
    ],
    "correctAnswer": 0,
    "rationale": "Triangulation, a concept from Bowen Family Systems Theory, occurs when a two-person system experiencing anxiety or conflict recruits a third person to stabilize the dyad and reduce tension. This creates a rigid, dysfunctional triangle where the third party (often a child) becomes overly involved in the parental relationship, compromising healthy boundaries and the child's development. Option A is correct. Option B (enmeshment) refers to diffuse boundaries in structural family therapy. Option C describes attunement in attachment theory. Option D is a psychodynamic defense mechanism. The PMHNP's goal is to help family members differentiate, maintain appropriate boundaries, and resolve dyadic conflicts without involving third parties. (Bowen Family Systems Theory, Family Therapy Literature)"
  },
  {
    "id": "58",
    "recall": "BRAIN PARTS... EXECUTIVE FUNCTION",
    "domain": "Scientific Foundation",
    "question": "A patient demonstrates impairments in planning, organizing, problem-solving, and decision-making following a traumatic brain injury. These executive functions are primarily controlled by which brain region?",
    "options": [
      "Occipital lobe",
      "Dorsolateral prefrontal cortex",
      "Cerebellum",
      "Temporal lobe"
    ],
    "correctAnswer": 1,
    "rationale": "The dorsolateral prefrontal cortex (DLPFC) is the primary brain region responsible for executive functions including planning, organizing, working memory, cognitive flexibility, problem-solving, decision-making, and impulse control. Damage to this region produces dysexecutive syndrome. Option B is correct. The ventromedial prefrontal cortex also contributes to executive function, particularly emotional decision-making. Option A processes visual information. Option C coordinates movement and balance. Option D is involved in memory and language. Executive dysfunction is seen in ADHD, frontotemporal dementia, schizophrenia, and traumatic brain injury. (Neuropsychology, Cognitive Neuroscience)"
  },
  {
    "id": "59",
    "recall": "ACUTE DYSTONIA",
    "domain": "Diagnosis and Treatment",
    "question": "A patient receiving haloperidol for acute agitation develops sudden-onset painful neck muscle spasms with head turned to one side (torticollis) and tongue protrusion. What is the first-line treatment for this acute dystonic reaction?",
    "options": [
      "Administer additional haloperidol",
      "Benztropine (Cogentin) 2 mg IM or diphenhydramine (Benadryl) 50 mg IM",
      "Lorazepam 2 mg IM",
      "Lithium carbonate"
    ],
    "correctAnswer": 1,
    "rationale": "Acute dystonia is an extrapyramidal symptom (EPS) characterized by sudden, sustained muscle contractions causing abnormal postures, typically occurring within hours to days of antipsychotic initiation or dose increase. First-line treatment is immediate administration of anticholinergic agents: benztropine 1-2 mg IM/IV or diphenhydramine 50 mg IM/IV, which rapidly reverse symptoms within minutes. Option B is correct. Option A would worsen the reaction. Option C (benzodiazepine) is not first-line for dystonia. Option D is irrelevant. After treatment, the PMHNP should consider prophylactic anticholinergics, reduce antipsychotic dose, or switch to a lower-potency agent. Risk factors include young males, high-potency first-generation antipsychotics, and rapid dose escalation. (FDA Prescribing Information, APA Practice Guidelines)"
  },
  {
    "id": "60",
    "recall": "KAVA KAVA",
    "domain": "Scientific Foundation",
    "question": "A patient taking kava kava, an herbal supplement for anxiety, should be counseled to avoid which medication class due to the risk of additive sedation and respiratory depression?",
    "options": [
      "Selective serotonin reuptake inhibitors",
      "Benzodiazepines",
      "Acetaminophen",
      "Nonsteroidal anti-inflammatory drugs"
    ],
    "correctAnswer": 1,
    "rationale": "Kava kava has CNS depressant properties and can cause additive sedation, ataxia, and respiratory depression when combined with other CNS depressants including benzodiazepines, alcohol, barbiturates, and opioids. Option B is correct. The PMHNP should counsel patients to avoid concurrent use and warn about driving impairment. Additionally, kava has been associated with hepatotoxicity, and the FDA issued warnings about liver damage risk. Option A is not the primary concern. Options C and D do not have significant interactions with kava. The PMHNP should assess all herbal supplements and over-the-counter medications during medication reconciliation. (FDA Warnings, Herbal Medicine Literature)"
  },
  {
    "id": "61",
    "recall": "FIBROMYALGIA",
    "domain": "Diagnosis and Treatment",
    "question": "A 45-year-old patient with fibromyalgia reports widespread chronic pain, fatigue, and sleep disturbance. Which medication is FDA-approved as first-line pharmacotherapy for fibromyalgia?",
    "options": [
      "Duloxetine (Cymbalta) or pregabalin (Lyrica)",
      "Benzodiazepines",
      "Haloperidol",
      "Lithium carbonate"
    ],
    "correctAnswer": 0,
    "rationale": "The FDA has approved three medications for fibromyalgia: duloxetine and milnacipran (SNRIs) and pregabalin (alpha-2-delta ligand anticonvulsant). These medications reduce pain, improve function, and address associated symptoms like depression, anxiety, and sleep disturbance. Option A is correct. Duloxetine enhances serotonin and norepinephrine in descending pain pathways; pregabalin reduces central sensitization. Gabapentin (not FDA-approved but often used) has similar mechanisms. Options B, C, and D are not indicated for fibromyalgia. Non-pharmacological treatments (exercise, CBT, sleep hygiene) are also essential. The PMHNP should assess for comorbid depression, anxiety, and sleep disorders. (FDA Approved Indications, Clinical Practice Guidelines)"
  },
  {
    "id": "62",
    "recall": "MAN WIFE DIES... SAY GOOD ABOUT HER",
    "domain": "Psychotherapy and Related Theories",
    "question": "A widower discusses his deceased wife during grief counseling and recalls only her positive qualities, describing her as \"perfect\" and \"flawless,\" despite acknowledging during the assessment that their marriage had significant conflicts. This is an example of which defense mechanism?",
    "options": [
      "Denial",
      "Idealization",
      "Projection",
      "Splitting"
    ],
    "correctAnswer": 1,
    "rationale": "Idealization is a defense mechanism involving exaggeration of the positive attributes of a person or situation while minimizing or ignoring negative aspects. In grief, idealization helps the bereaved cope with loss and ambivalent feelings about the deceased. Option B is correct. Option A (denial) involves refusing to acknowledge reality. Option C (projection) involves attributing one's unacceptable feelings to others. Option D (splitting) involves viewing people as all-good or all-bad with no integration. Idealization is generally considered a higher-level, more adaptive defense mechanism compared to primitive defenses. The PMHNP should gently help the patient integrate positive and negative memories for healthy grief processing. (Psychodynamic Theory, Grief and Bereavement Literature)"
  },
  {
    "id": "63",
    "recall": "RISPERDAL METABOLIC",
    "domain": "Advanced Practice Skills",
    "question": "According to APA guidelines for monitoring metabolic syndrome in patients on antipsychotic medications, which measurement should be included in routine assessments?",
    "options": [
      "Head circumference",
      "Waist circumference",
      "Arm span measurement",
      "Height only without weight"
    ],
    "correctAnswer": 1,
    "rationale": "APA consensus guidelines for antipsychotic monitoring include baseline and periodic assessment of waist circumference (at umbilicus), BMI, blood pressure, fasting glucose, and fasting lipid panel to detect metabolic syndrome. Waist circumference >40 inches (men) or >35 inches (women) indicates abdominal obesity, a key metabolic syndrome criterion. Option B is correct. Metabolic syndrome includes 3+ of: abdominal obesity, hypertriglyceridemia, low HDL, hypertension, and elevated fasting glucose. Options A, C, and D are not part of metabolic monitoring. The PMHNP should assess at baseline, 4 weeks, 8 weeks, 12 weeks, quarterly, and annually, intervening with lifestyle modifications or medication changes as needed. (APA/ADA/AHA Consensus Statement on Metabolic Monitoring)"
  },
  {
    "id": "64",
    "recall": "LITHIUM AND INDOCIN",
    "domain": "Scientific Foundation",
    "question": "A patient stabilized on lithium carbonate 900 mg daily (level 0.8 mEq/L) is prescribed ibuprofen 600 mg three times daily for arthritis pain. What effect should the PMHNP anticipate on lithium levels?",
    "options": [
      "Lithium levels will increase, potentially causing toxicity",
      "Lithium levels will decrease, reducing efficacy",
      "NSAIDs must be absolutely contraindicated with lithium",
      "No interaction will occur"
    ],
    "correctAnswer": 0,
    "rationale": "NSAIDs (including ibuprofen, naproxen, indomethacin, ketorolac) reduce renal blood flow and glomerular filtration, decreasing lithium clearance and increasing serum lithium levels by 15-60%, potentially causing toxicity. Option A is correct. The PMHNP should monitor lithium levels more frequently (1-2 weeks after NSAID initiation), consider dose reduction, watch for toxicity signs (tremor, confusion, ataxia, nausea), and consider aspirin or acetaminophen as safer alternatives. Option B is incorrect as levels increase. Option C is too absolute—careful monitoring allows concurrent use. Option D ignores a significant, well-documented interaction. Diuretics (especially thiazides) also increase lithium levels. (FDA Prescribing Information, Clinical Pharmacology)"
  },
  {
    "id": "65",
    "recall": "MMSE THOUGHT PROCESS VS CONTENT",
    "domain": "Diagnosis and Treatment",
    "question": "During a mental status examination, a patient endorses active suicidal ideation with a plan. The PMHNP documents this finding under which category?",
    "options": [
      "Thought process",
      "Thought content",
      "Insight",
      "Judgment"
    ],
    "correctAnswer": 1,
    "rationale": "Mental status examination distinguishes between thought process and thought content. Thought content refers to WHAT the patient thinks—the actual ideas, beliefs, preoccupations, obsessions, delusions, suicidal ideation, homicidal ideation, and other specific thoughts. Option B is correct. Thought process refers to HOW the patient thinks—the flow, organization, and form of thinking (e.g., linear, tangential, circumstantial, loose associations, flight of ideas, thought blocking). Option A is incorrect. Option C (insight) refers to awareness of illness. Option D (judgment) refers to decision-making capacity. Proper documentation of suicidal ideation includes plan, intent, access to means, protective factors, and risk assessment. (Mental Status Examination, Psychiatric Documentation Standards)"
  },
  {
    "id": "66",
    "recall": "REGLAN",
    "domain": "Scientific Foundation",
    "question": "A patient has been taking metoclopramide (Reglan) 10 mg four times daily for chronic gastroparesis for 6 months. What serious adverse effect has led to FDA black box warnings for this medication?",
    "options": [
      "Tardive dyskinesia",
      "Renal calculi",
      "Contact dermatitis",
      "Gouty arthritis"
    ],
    "correctAnswer": 0,
    "rationale": "Metoclopramide is a dopamine D2 receptor antagonist that enhances gastric motility. Chronic use (>12 weeks) carries significant risk for tardive dyskinesia (TD), a potentially irreversible movement disorder. The FDA issued a black box warning limiting use to 12 weeks and requiring informed consent about TD risk. Option A is correct. Risk increases with duration, dose, elderly patients, and female gender. TD manifests as involuntary, repetitive movements of face, mouth, tongue, and extremities. Options B, C, and D are not associated with metoclopramide. The PMHNP should perform AIMS assessments, use the lowest effective dose for the shortest duration, and consider alternatives (domperidone where available, erythromycin). (FDA Black Box Warning, Prescribing Information)"
  },
  {
    "id": "67",
    "recall": "SERIAL 7",
    "domain": "Diagnosis and Treatment",
    "question": "During cognitive screening, the PMHNP asks a patient to subtract 7 from 100 serially (serial 7s test). This assessment primarily evaluates which cognitive domain?",
    "options": [
      "Long-term memory recall",
      "Concentration, attention, and working memory",
      "Language fluency and naming",
      "Visuospatial construction ability"
    ],
    "correctAnswer": 1,
    "rationale": "The serial 7s test (100-7=93, 93-7=86, etc.) or serial 3s for less educated patients assesses sustained attention, concentration, working memory, and basic calculation ability. It requires holding information in mind while manipulating it—core working memory function. Option B is correct. Impairment suggests attention deficits, delirium, dementia, or metabolic encephalopathy. Option A (long-term memory) is assessed through personal history or delayed recall tasks. Option C is assessed through naming objects or verbal fluency tasks. Option D is assessed through clock drawing or copying figures. Alternative attention tests include spelling WORLD backwards or reciting months in reverse. (Mental Status Examination, Cognitive Assessment Literature)"
  },
  {
    "id": "68",
    "recall": "CHILD WEIGHT LOSS",
    "domain": "Diagnosis and Treatment",
    "question": "A 3-year-old presents with irritability, anorexia, developmental regression, and unexplained weight loss. The child lives in an older urban home. What screening test should the PMHNP prioritize?",
    "options": [
      "Blood lead level",
      "Serum iron and ferritin",
      "Serum zinc level",
      "Serum magnesium level"
    ],
    "correctAnswer": 0,
    "rationale": "Lead toxicity presents with irritability, anorexia, developmental delays or regression, weight loss, abdominal pain, constipation, and cognitive impairment. Children in older homes (pre-1978 with lead paint) are at highest risk. Blood lead level screening is essential. Option A is correct. Even low levels (<5 mcg/dL) cause neurodevelopmental harm. Treatment includes removing exposure source, nutritional support (iron, calcium), and chelation therapy for severe cases (>45 mcg/dL). Option B (iron deficiency) could cause some symptoms but doesn't explain the full presentation or environmental risk. Options C and D are less likely. The CDC recommends universal screening in high-risk areas. (CDC Lead Poisoning Prevention Guidelines, AAP Recommendations)"
  },
  {
    "id": "69",
    "recall": "THOUGHT DISORDER",
    "domain": "Diagnosis and Treatment",
    "question": "The PMHNP asks a patient to interpret the proverb \"People in glass houses shouldn't throw stones.\" This cognitive assessment primarily evaluates:",
    "options": [
      "Abstract thinking ability",
      "Serial calculation skills",
      "Recall memory",
      "Object naming and language"
    ],
    "correctAnswer": 0,
    "rationale": "Proverb interpretation assesses abstract thinking versus concrete thinking. Abstract thinkers understand metaphorical meaning (\"Don't criticize others when you have faults yourself\"), while concrete thinkers interpret literally (\"Glass would break\"). Option A is correct. Concrete thinking is seen in schizophrenia, autism spectrum disorder, dementia, intellectual disability, and frontal lobe damage. Abstract thinking requires intact prefrontal cortex function. Option B is assessed with serial 7s. Option C is assessed with recall tasks (e.g., three-word recall at 5 minutes). Option D is assessed with naming objects. Cultural and educational background must be considered when interpreting proverb responses. (Mental Status Examination, Cognitive Assessment)"
  },
  {
    "id": "70",
    "recall": "PREVENT ODD TO CONDUCT",
    "domain": "Diagnosis and Treatment",
    "question": "A 7-year-old child is diagnosed with Oppositional Defiant Disorder (ODD). Which evidence-based intervention is most effective at preventing progression to Conduct Disorder?",
    "options": [
      "Stimulant medication monotherapy",
      "Parent Management Training (PMT)",
      "Residential treatment placement",
      "Juvenile detention programs"
    ],
    "correctAnswer": 1,
    "rationale": "Parent Management Training (PMT) is an evidence-based behavioral intervention that teaches parents effective discipline strategies, positive reinforcement, consistent limit-setting, and problem-solving skills. PMT significantly reduces oppositional behaviors and prevents progression from ODD to more severe Conduct Disorder. Option B is correct. PMT programs include Triple P (Positive Parenting Program), Incredible Years, and PCIT (Parent-Child Interaction Therapy). Option A may help comorbid ADHD but doesn't address behavioral parenting. Option C is overly restrictive and potentially harmful. Option D is punitive and ineffective. Early intervention with evidence-based parenting programs prevents escalation to antisocial behavior. (APA Practice Parameters, Evidence-Based Prevention Programs)"
  },
  {
    "id": "71",
    "recall": "CHILD INPATIENT PARENTS CONCERNED",
    "domain": "Advanced Practice Skills",
    "question": "A 10-year-old is admitted to an inpatient psychiatric unit for suicidal ideation. When should discharge planning and parent education about aftercare begin?",
    "options": [
      "On the day of discharge",
      "Upon admission to the unit",
      "One week after discharge",
      "Discharge planning is not necessary for pediatric admissions"
    ],
    "correctAnswer": 1,
    "rationale": "Best practice standards from The Joint Commission (TJC) and APA guidelines require that discharge planning begin at admission. Early discharge planning involving family education, safety planning, outpatient referrals, medication teaching, and community resource coordination improves outcomes, reduces readmission rates, and ensures continuity of care. Option B is correct. This is especially critical for pediatric psychiatric admissions where family engagement is essential for recovery. Option A is too late and leads to inadequate preparation. Option C is inappropriate as planning should occur before discharge. Option D violates quality standards. The PMHNP should collaborate with the family throughout admission, addressing barriers to aftercare and ensuring appropriate follow-up within 7 days. (TJC Standards, APA Practice Guidelines)"
  },
  {
    "id": "72",
    "recall": "ANTISOCIAL PERSONALITY D/O",
    "domain": "Diagnosis and Treatment",
    "question": "Individuals diagnosed with Antisocial Personality Disorder (ASPD) have significantly elevated risk for which outcome?",
    "options": [
      "Completed suicide only",
      "Interpersonal violence and homicide perpetration",
      "Panic disorder with agoraphobia",
      "Primary psychotic disorder"
    ],
    "correctAnswer": 1,
    "rationale": "Antisocial Personality Disorder (ASPD) is characterized by pervasive disregard for and violation of others' rights, deceitfulness, impulsivity, aggression, reckless disregard for safety, irresponsibility, and lack of remorse. Individuals with ASPD have significantly elevated rates of interpersonal violence, homicide perpetration, criminal behavior, and incarceration. Option B is correct. They also have increased suicide risk, substance use disorders, and early mortality. Option A understates risk as violence toward others is prominent. Option C is not associated with ASPD. Option D may co-occur but is not the primary risk. ASPD emerges from Conduct Disorder in childhood. Treatment is challenging; therapeutic communities and cognitive-behavioral approaches show modest benefit. (DSM-5-TR, Violence Risk Assessment Literature)"
  },
  {
    "id": "73",
    "recall": "HIV DEMENTIA EARLY SIGNS",
    "domain": "Diagnosis and Treatment",
    "question": "A patient with HIV infection presents with cognitive complaints. What is the earliest and most common cognitive symptom of HIV-Associated Neurocognitive Disorder (HAND)?",
    "options": [
      "Severe amnesia for recent events",
      "Psychomotor slowing and impaired concentration/attention",
      "Aphasia and language disturbance",
      "Apraxia and inability to perform learned motor tasks"
    ],
    "correctAnswer": 1,
    "rationale": "HIV-Associated Neurocognitive Disorder (HAND) is a subcortical dementia characterized by early psychomotor slowing, impaired attention and concentration, executive dysfunction, and apathy—reflecting basal ganglia and white matter involvement. Option B is correct. Motor symptoms (tremor, gait disturbance) and behavioral changes also occur early. Cortical signs like aphasia, agnosia, and apraxia (Options C and D) are rare in HAND and suggest alternative diagnoses. Option A occurs later. HAND has become less common and less severe with effective antiretroviral therapy (ART). The PMHNP should assess medication adherence, screen for other causes (opportunistic infections, medication effects), and coordinate with infectious disease specialists. (DSM-5-TR, HIV Neurocognitive Literature)"
  },
  {
    "id": "74",
    "recall": "PSEUDO DEMENTIA",
    "domain": "Diagnosis and Treatment",
    "question": "A 72-year-old patient presents with memory complaints and cognitive difficulties. Which clinical features would most strongly suggest depression with cognitive impairment (pseudodementia) rather than true dementia?",
    "options": [
      "Insidious onset over years with \"near-miss\" answers and confabulation",
      "Rapid onset over weeks with prominent \"I don't know\" responses that are reversible with antidepressant treatment",
      "Progressive, irreversible cognitive decline despite treatment",
      "Lewy bodies on autopsy findings"
    ],
    "correctAnswer": 1,
    "rationale": "Pseudodementia (depression-related cognitive impairment) presents with rapid onset (weeks to months), prominent subjective complaints of memory loss, frequent \"I don't know\" responses (lack of effort), inconsistent performance on testing, psychomotor retardation, and reversibility with antidepressant treatment. Option B is correct. In contrast, true dementia has insidious onset, patients minimize deficits, give \"near-miss\" answers or confabulate, show consistent impairment, and have progressive irreversible decline (Option A). Option C describes dementia. Option D describes dementia with Lewy bodies. The PMHNP should conduct depression screening, trial antidepressants, and reassess cognition after mood improvement. However, depression can also coexist with or herald true dementia. (Geriatric Psychiatry, Differential Diagnosis Literature)"
  },
  {
    "id": "75",
    "recall": "RISK FOR SUICIDE",
    "domain": "Diagnosis and Treatment",
    "question": "Based on epidemiological data, which demographic group has the highest rate of completed suicide in the United States?",
    "options": [
      "Adolescent females",
      "Elderly White males, divorced or widowed",
      "Married Hispanic males",
      "Young mothers with postpartum depression"
    ],
    "correctAnswer": 1,
    "rationale": "Elderly White males, particularly those who are divorced, widowed, or socially isolated, have the highest completed suicide rates in the U.S. Option B is correct. Risk factors include: male gender (higher completion rates despite lower attempt rates), advanced age (>65, especially >85), White race, access to lethal means (firearms), psychiatric illness (depression, substance use), chronic medical illness, social isolation, and recent loss. Option A (adolescent females) has high attempt rates but lower completion rates. Options C and D have lower rates. The PMHNP should conduct comprehensive suicide risk assessment including ideation, intent, plan, means, protective factors, and implement safety planning and lethal means restriction. (CDC Suicide Statistics, APA Practice Guidelines)"
  },
  {
    "id": "76",
    "recall": "NEW ONSET BIPOLAR ADOLESCENT",
    "domain": "Diagnosis and Treatment",
    "question": "A 16-year-old has been newly diagnosed with Bipolar I Disorder following a manic episode. What should be the PMHNP's first intervention?",
    "options": [
      "Immediately initiate lithium without discussion",
      "Provide comprehensive psychoeducation to patient and family about the illness, treatment, and prognosis",
      "Arrange immediate psychiatric hospitalization regardless of safety",
      "Recommend psychotherapy only without medication"
    ],
    "correctAnswer": 1,
    "rationale": "Psychoeducation is the foundational first intervention for newly diagnosed bipolar disorder. It involves educating the patient and family about the illness, treatment options (medications, therapy), importance of medication adherence, early warning signs of relapse, lifestyle factors (sleep, substance avoidance), and long-term management. Option B is correct. Psychoeducation improves treatment adherence, relapse prevention, and functional outcomes. Option A lacks informed consent and therapeutic alliance. Option C is only indicated if patient is unsafe or severely impaired. Option D is insufficient as pharmacotherapy is essential for bipolar I disorder. The PMHNP should then initiate mood stabilizer (lithium, valproate) or atypical antipsychotic and provide ongoing therapy (family-focused therapy, CBT, or interpersonal and social rhythm therapy). (APA Practice Guidelines for Bipolar Disorder)"
  },
  {
    "id": "77",
    "recall": "PT SHOUTS SHE WAS RAPED",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "A highly agitated patient on an inpatient unit is shouting, \"I was raped! I was raped!\" What is the PMHNP's immediate priority?",
    "options": [
      "Call police immediately to file a report",
      "Reassure the patient she is in a safe environment and conduct trauma-informed assessment",
      "Administer sedating medication immediately",
      "Leave the room and ignore the statement"
    ],
    "correctAnswer": 1,
    "rationale": "Trauma-informed care principles require the PMHNP to first establish safety, provide reassurance, maintain calm presence, and validate the patient's distress without judgment. Option B is correct. After ensuring emotional and physical safety, the PMHNP should assess whether this is a recent assault requiring medical forensic examination (within 72-120 hours), historical trauma, flashback, or psychotic symptom. If recent, preserve evidence, avoid showering, and arrange Sexual Assault Nurse Examiner (SANE) evaluation and police involvement per patient consent. Option A is premature without assessment and consent. Option C may be needed for severe agitation but safety and assessment come first. Option D violates duty to assess and respond. (SAMHSA Trauma-Informed Care Principles, Sexual Assault Response Protocols)"
  },
  {
    "id": "78",
    "recall": "DISCREPANCY CLINICAL TRIALS... CHILDREN PLACEBO",
    "domain": "Scientific Foundation",
    "question": "Clinical trials of antidepressants in pediatric populations demonstrate what key difference compared to adult trials?",
    "options": [
      "Children show significantly higher placebo response rates (30-50%)",
      "Children show lower placebo response rates than adults",
      "No difference in placebo response rates between age groups",
      "Adults cannot ethically receive placebo in depression trials"
    ],
    "correctAnswer": 0,
    "rationale": "Pediatric depression clinical trials consistently demonstrate higher placebo response rates (30-50%) compared to adults (20-30%), making it statistically difficult to demonstrate drug-placebo separation and medication efficacy. Option A is correct. This may reflect developmental factors, spontaneous remission, therapeutic relationship effects, family involvement, and neuroplasticity. Only fluoxetine has robust FDA approval for pediatric depression; escitalopram has some evidence. The FDA black box warning about increased suicidality risk (4% vs 2% placebo) in youth on antidepressants requires close monitoring. Option B is incorrect. Option C ignores the well-documented difference. Option D is false as placebo-controlled trials are ethical with appropriate safeguards. (FDA Guidance, Pediatric Psychopharmacology Research)"
  },
  {
    "id": "79",
    "recall": "EPS",
    "domain": "Scientific Foundation",
    "question": "Extrapyramidal symptoms (EPS) from antipsychotic medications result from dopamine blockade in which neuroanatomical pathway?",
    "options": [
      "Mesolimbic pathway",
      "Nigrostriatal pathway",
      "Tuberoinfundibular pathway",
      "Mesocortical pathway"
    ],
    "correctAnswer": 1,
    "rationale": "The nigrostriatal pathway projects from the substantia nigra to the striatum (caudate and putamen) and is responsible for motor control and coordination. Dopamine D2 receptor blockade in this pathway causes extrapyramidal symptoms (EPS) including acute dystonia, parkinsonism (bradykinesia, rigidity, tremor), and akathisia. Chronic blockade leads to tardive dyskinesia. Option B is correct. Option A (mesolimbic pathway: ventral tegmental area to nucleus accumbens) mediates positive psychotic symptoms; blockade here provides therapeutic antipsychotic effect. Option C (tuberoinfundibular pathway) regulates prolactin; blockade causes hyperprolactinemia. Option D (mesocortical pathway) mediates negative symptoms and cognition. (Stahl's Essential Psychopharmacology, Neuroanatomy)"
  },
  {
    "id": "80",
    "recall": "CHILD SAW SHOOTING... FEARFUL",
    "domain": "Diagnosis and Treatment",
    "question": "A 9-year-old child witnessed a fatal shooting in the neighborhood 2 weeks ago and now exhibits pervasive worry about death, hypervigilance, intrusive memories, and avoidance of the area. What is the most likely diagnosis?",
    "options": [
      "Generalized Anxiety Disorder",
      "Acute Stress Disorder",
      "Posttraumatic Stress Disorder",
      "Major Depressive Disorder"
    ],
    "correctAnswer": 1,
    "rationale": "Acute Stress Disorder (ASD) is diagnosed when trauma-related symptoms (intrusive memories, avoidance, negative mood, dissociation, hyperarousal) occur 3 days to 1 month following exposure to actual or threatened death, serious injury, or sexual violence. Option B is correct. This child's symptoms began 2 weeks post-trauma, falling within the ASD timeframe. If symptoms persist beyond 1 month, the diagnosis converts to PTSD (Option C). Option A doesn't account for trauma exposure. Option D may co-occur but doesn't explain the trauma-specific presentation. Treatment includes trauma-focused CBT, EMDR, parent involvement, and safety restoration. Early intervention may prevent PTSD development. (DSM-5-TR, Trauma Treatment Guidelines)"
  },
  {
    "id": "81",
    "recall": "CHILD SEES MONSTERS",
    "domain": "Diagnosis and Treatment",
    "question": "A parent reports their 4-year-old child is \"seeing monsters\" in the bedroom at night and is afraid to sleep alone. How should the PMHNP interpret this presentation?",
    "options": [
      "Normal developmental fear and magical thinking for this age",
      "Early-onset schizophrenia requiring antipsychotic medication",
      "Posttraumatic stress disorder from abuse",
      "Intellectual disability"
    ],
    "correctAnswer": 0,
    "rationale": "Ages 3-6 years represent the preoperational stage of cognitive development characterized by magical thinking, animism, and difficulty distinguishing fantasy from reality. Developmental fears during this period commonly include darkness, monsters, imaginary creatures, separation from parents, and loud noises. Option A is correct and this is normative, not pathological. The PMHNP should reassure parents, recommend nightlights, comfort objects, bedtime routines, and gradual exposure. Option B is highly unlikely as early-onset schizophrenia is extremely rare before age 12 and would include additional symptoms. Option C requires trauma history. Option D is not indicated by this presentation alone. (Developmental Psychology, Piaget's Cognitive Development Theory)"
  },
  {
    "id": "82",
    "recall": "WAKES UP SCREAMING... SLEEP PROBLEM",
    "domain": "Diagnosis and Treatment",
    "question": "A 6-year-old child experiences episodes of waking up screaming, inconsolable, with no memory of the event in the morning. When assessing for night terrors (sleep terrors), what important factor should the PMHNP evaluate?",
    "options": [
      "Family history of parasomnias and sleep disorders",
      "History of sexual abuse",
      "Dietary intake and food allergies",
      "Academic performance at school"
    ],
    "correctAnswer": 0,
    "rationale": "Night terrors (sleep terrors) are a parasomnia occurring during non-REM (stage 3-4) sleep, characterized by sudden arousal with intense fear, screaming, autonomic activation, and amnesia for the event. They have a strong genetic component with family history being the most significant risk factor. Option A is correct. Other factors include sleep deprivation, fever, medications, and sleep-disordered breathing. Option B may cause nightmares (REM sleep) but is not the primary assessment for typical night terrors. Options C and D are less relevant. Management includes reassurance, safety measures, adequate sleep, treating underlying sleep disorders, and scheduled awakenings if frequent. Night terrors typically resolve by adolescence. (DSM-5-TR, Sleep Medicine)"
  },
  {
    "id": "83",
    "recall": "VETERAN SAD REMEMBERS EVENT",
    "domain": "Diagnosis and Treatment",
    "question": "A military veteran reports feeling sad when remembering a deceased friend from combat but is functioning well at work and home, engaging in social activities, and has no suicidal ideation. What is the most appropriate intervention?",
    "options": [
      "Initiate antidepressant and trauma-focused therapy immediately",
      "Provide supportive counseling and encourage pre-deployment activities and social connections",
      "Initiate prolonged exposure therapy for PTSD",
      "Recommend immediate psychiatric hospitalization"
    ],
    "correctAnswer": 1,
    "rationale": "This veteran is experiencing uncomplicated, normal grief—sadness related to loss without functional impairment, suicidality, or pathological symptoms. Grief is not a disorder and does not require psychiatric treatment unless complicated features develop (persistent complex bereavement disorder). Option B is correct, providing supportive care, normalizing grief reactions, validating emotions, encouraging social connection and meaningful activities. Option A medicalizes normal grief unnecessarily. Option C is for PTSD with specific trauma symptoms, not simple grief. Option D is inappropriate given good functioning and no safety concerns. The PMHNP should monitor for complicated grief, depression, or PTSD development and provide resources as needed. (DSM-5-TR, Grief and Bereavement Literature)"
  },
  {
    "id": "84",
    "recall": "HERPES 3 WEEKS",
    "domain": "Diagnosis and Treatment",
    "question": "A 28-year-old patient was diagnosed with genital herpes 3 weeks ago and presents with significant distress, social withdrawal, difficulty concentrating at work, and tearfulness about the diagnosis. What is the most likely diagnosis?",
    "options": [
      "Adjustment Disorder with depressed mood",
      "Major Depressive Disorder",
      "Posttraumatic Stress Disorder",
      "Generalized Anxiety Disorder"
    ],
    "correctAnswer": 0,
    "rationale": "Adjustment Disorder is diagnosed when emotional or behavioral symptoms develop within 3 months of an identifiable stressor (herpes diagnosis), causing marked distress or functional impairment, but not meeting criteria for another mental disorder. Symptoms resolve within 6 months after the stressor ends or patient adapts. Option A is correct. This patient's symptoms emerged within 3 weeks of diagnosis with clear temporal relationship. Option B (Major Depression) requires 2+ weeks of symptoms and typically lacks clear precipitant. Option C requires trauma exposure with specific PTSD symptoms. Option D involves excessive worry not clearly linked to a stressor. Treatment includes supportive therapy, CBT, psychoeducation about herpes, and potentially brief pharmacotherapy if needed. (DSM-5-TR, Stress-Related Disorders)"
  },
  {
    "id": "85",
    "recall": "NURSE ATTACKED 3 WEEKS AGO",
    "domain": "Diagnosis and Treatment",
    "question": "A nurse was physically assaulted by a patient 3 weeks ago and now experiences intrusive memories of the attack, hypervigilance on the unit, avoidance of the area where the assault occurred, and sleep disturbance. What is the most appropriate diagnosis?",
    "options": [
      "Acute Stress Disorder",
      "Posttraumatic Stress Disorder",
      "Adjustment Disorder",
      "Generalized Anxiety Disorder"
    ],
    "correctAnswer": 0,
    "rationale": "Acute Stress Disorder (ASD) is diagnosed when trauma-related symptoms (intrusive memories, avoidance, negative mood alterations, dissociative symptoms, hyperarousal) occur 3 days to 1 month following trauma exposure. Option A is correct. This nurse's symptoms emerged 3 weeks post-assault, within the ASD timeframe. If symptoms persist beyond 1 month, diagnosis changes to PTSD (Option B). Option C (Adjustment Disorder) doesn't capture the trauma-specific symptom cluster. Option D doesn't account for trauma exposure and specific trauma symptoms. Treatment includes trauma-focused CBT, EMDR, workplace safety interventions, and support. ASD increases risk for PTSD development; early intervention is critical. Healthcare workers face significant workplace violence risk requiring institutional prevention programs. (DSM-5-TR, Occupational Trauma Literature)"
  },
  {
    "id": "86",
    "recall": "PATIENT 2000 CALORIE BUT STAFF GIVING FOOD",
    "domain": "Diagnosis and Treatment",
    "question": "A severely malnourished patient with anorexia nervosa (BMI 13.2) is admitted for medical stabilization. The treatment team rapidly increases caloric intake to 2500 calories daily. What life-threatening complication should the PMHNP monitor for most closely?",
    "options": [
      "Refeeding syndrome with hypophosphatemia",
      "Hyperkalemia",
      "Hyperphosphatemia",
      "Metabolic alkalosis"
    ],
    "correctAnswer": 0,
    "rationale": "Refeeding syndrome is a life-threatening complication of rapid nutritional rehabilitation in severely malnourished patients. When carbohydrate intake suddenly increases, insulin secretion causes intracellular shifts of phosphate, potassium, and magnesium, causing severe hypophosphatemia, hypokalemia, and hypomagnesemia. This leads to cardiac arrhythmias, respiratory failure, seizures, rhabdomyolysis, and death. Option A is correct. Prevention requires slow, cautious refeeding (starting 1000-1400 kcal/day), thiamine supplementation before refeeding, electrolyte monitoring and aggressive repletion, and cardiac monitoring. Option B is wrong—hypokalemia, not hyperkalemia, occurs. Option C is opposite—hypophosphatemia occurs. Option D is incorrect. (APA Practice Guidelines for Eating Disorders, Medical Stabilization Protocols)"
  },
  {
    "id": "87",
    "recall": "GIRL SCHIZOTYPAL",
    "domain": "Diagnosis and Treatment",
    "question": "A 15-year-old diagnosed with Schizotypal Personality Disorder exhibits significant social deficits, odd thinking, and perceptual distortions. What intervention would be most beneficial for improving social functioning?",
    "options": [
      "Social skills training",
      "Antipsychotic medication monotherapy without therapy",
      "Encouraging social isolation to reduce anxiety",
      "Electroconvulsive therapy"
    ],
    "correctAnswer": 0,
    "rationale": "Schizotypal Personality Disorder is characterized by acute discomfort in close relationships, cognitive/perceptual distortions, and eccentric behavior. Social skills training is the most effective intervention for improving social functioning, teaching conversational skills, interpretation of social cues, and relationship building. Option A is correct. Low-dose antipsychotics may be helpful for perceptual distortions and magical thinking but don't address skill deficits. Option B lacks essential psychosocial intervention. Option C worsens social isolation and functional impairment. Option D is not indicated for personality disorders. Supportive psychotherapy and cognitive-behavioral approaches also help. Schizotypal PD is in the schizophrenia spectrum and carries increased risk for psychotic disorders. (DSM-5-TR, APA Practice Guidelines)"
  },
  {
    "id": "88",
    "recall": "LISDEXAMFETAMINE (VYVANSE) FOR BINGE EATING",
    "domain": "Diagnosis and Treatment",
    "question": "A 32-year-old patient is diagnosed with moderate-to-severe Binge Eating Disorder. Which medication has FDA approval specifically for this indication?",
    "options": [
      "Lisdexamfetamine (Vyvanse)",
      "Mixed amphetamine salts (Adderall)",
      "Methylphenidate (Ritalin)",
      "Atomoxetine (Strattera)"
    ],
    "correctAnswer": 0,
    "rationale": "Lisdexamfetamine (Vyvanse) is the only FDA-approved medication for moderate-to-severe Binge Eating Disorder (BED). The mechanism is not fully understood but likely involves reducing impulsivity and reward-seeking behavior related to food. Dosing is typically 50-70 mg daily. Option A is correct. Options B, C, and D are not FDA-approved for BED. Other treatments include CBT (first-line psychotherapy), topiramate (off-label), SSRIs (off-label), and antiobesity medications. The PMHNP should screen for comorbid depression, anxiety, substance use, and assess cardiovascular status before starting stimulants. Weight loss may occur but is not the primary therapeutic goal. (FDA Approved Indication, APA Practice Guidelines for Eating Disorders)"
  },
  {
    "id": "89",
    "recall": "HUNTINGTONS",
    "domain": "Scientific Foundation",
    "question": "The PMHNP is providing genetic counseling to a patient with Huntington's Disease, an autosomal dominant disorder. What is the risk that each biological child will inherit the disease?",
    "options": [
      "25% risk per child",
      "50% risk per child",
      "100% risk per child",
      "0% risk (not inherited)"
    ],
    "correctAnswer": 1,
    "rationale": "Autosomal dominant inheritance means only one copy of the mutated gene (from one parent) is needed to cause the disease. Each child has a 50% chance of inheriting the affected gene and developing the disease, regardless of gender. Option B is correct. Huntington's Disease is caused by CAG trinucleotide repeat expansion in the huntingtin gene; genetic anticipation causes earlier onset and increased severity in successive generations. Option A represents autosomal recessive inheritance. Option C would require both parents to be affected. Option D is incorrect. Presymptomatic genetic testing is available but raises ethical considerations. Psychiatric symptoms (depression, irritability, psychosis) often precede motor symptoms. (Medical Genetics, Huntington's Disease Guidelines)"
  },
  {
    "id": "90",
    "recall": "SURGEON EDUCATE PRE OP",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "Providing comprehensive preoperative education to patients about surgical risks, benefits, and alternatives represents primarily:",
    "options": [
      "An ethical obligation and legal requirement for informed consent",
      "An optional courtesy that improves patient satisfaction",
      "A liability shield with no ethical basis",
      "A responsibility exclusive to nursing staff"
    ],
    "correctAnswer": 0,
    "rationale": "Informed consent is both an ethical obligation (respecting patient autonomy per the principle of respect for persons) and a legal requirement before medical procedures. Valid informed consent requires: disclosure of diagnosis, proposed treatment, risks and benefits, alternatives including no treatment, and assessment of patient's understanding and decision-making capacity. Option A is correct. This reflects the ethical principle of autonomy and legal doctrine of battery (unauthorized touching). Option B minimizes the ethical and legal imperative. Option C mischaracterizes informed consent. Option D is incorrect—the performing provider holds primary responsibility for obtaining consent. The PMHNP ensures informed consent for psychotropic medications and procedures within their scope. (Medical Ethics, Informed Consent Doctrine, ANA Code of Ethics)"
  },
  {
    "id": "91",
    "recall": "ANEMIA",
    "domain": "Advanced Practice Skills",
    "question": "A patient's laboratory results show macrocytic anemia with elevated mean corpuscular volume (MCV >100 fL). What is the most common cause the PMHNP should investigate?",
    "options": [
      "Iron deficiency",
      "Vitamin B12 or folate deficiency",
      "Thalassemia",
      "Lead poisoning"
    ],
    "correctAnswer": 1,
    "rationale": "Macrocytic anemia (large red blood cells, MCV >100 fL) is most commonly caused by vitamin B12 (cobalamin) or folate (vitamin B9) deficiency, which impairs DNA synthesis during RBC production. Option B is correct. Other causes include alcohol use disorder, hypothyroidism, liver disease, and certain medications (methotrexate, phenytoin, zidovudine). B12 deficiency also causes neurological symptoms (peripheral neuropathy, cognitive impairment, subacute combined degeneration). Options A, C, and D cause microcytic anemia (small RBCs, low MCV <80 fL). The PMHNP should order B12, folate, methylmalonic acid, homocysteine levels, and assess diet, medications, and malabsorption risk. B12 deficiency is common in elderly, vegetarians/vegans, pernicious anemia, and metformin users. (Hematology, Internal Medicine)"
  },
  {
    "id": "92",
    "recall": "GENDER IDENTITY REQUEST",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "An adolescent patient assigned female at birth requests to be called \"John\" and referred to with he/him pronouns. What is the PMHNP's most appropriate response?",
    "options": [
      "Use only the legal name until legally changed",
      "Consult with parents before honoring the request",
      "Respect the chosen name and pronouns immediately",
      "Delay honoring the request until after extensive therapy"
    ],
    "correctAnswer": 2,
    "rationale": "Gender-affirming care requires immediate respect for a patient's chosen name and pronouns regardless of legal name, parental consent, or treatment status. This basic respect reduces gender dysphoria, depression, suicidality, and builds therapeutic alliance. Option C is correct and aligns with professional standards from APA, AMA, and WPATH (World Professional Association for Transgender Health). Option A violates affirming care principles. Option B breaches confidentiality and autonomy (though parental involvement is appropriate for medical interventions). Option D delays essential affirmation. The PMHNP should also document chosen name and pronouns in the medical record, assess dysphoria and mental health, provide support, and connect to resources. Gender-affirming care significantly improves mental health outcomes. (WPATH Standards of Care, APA Guidelines for Transgender Care)"
  },
  {
    "id": "93",
    "recall": "ASIAN CULTURAL BELIEF",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "An Asian-American patient avoids direct eye contact with the PMHNP and defers treatment decisions to family members. The PMHNP should interpret this behavior as most likely reflecting:",
    "options": [
      "Depression with low self-esteem and passive ideation",
      "Lack of understanding or cognitive impairment",
      "Culturally appropriate expressions of respect and collectivism",
      "Treatment resistance and poor prognosis"
    ],
    "correctAnswer": 2,
    "rationale": "Many Asian cultures value hierarchical respect, where avoiding direct eye contact with authority figures demonstrates respect rather than evasion or pathology. Similarly, collectivist cultural values emphasize family-centered decision-making over individual autonomy. Option C is correct, recognizing normative cultural behavior. Misinterpreting cultural norms as psychopathology causes misdiagnosis and damages therapeutic alliance. Option A pathologizes cultural behavior. Option B assumes deficit. Option D demonstrates cultural incompetence. The PMHNP should practice cultural humility, assess within cultural context, involve family respectfully when appropriate, and adapt communication styles. Cultural competence requires awareness of one's own biases, knowledge of diverse cultures, and culturally adapted skills. (Cultural Competence in Healthcare, DSM-5-TR Cultural Formulation)"
  },
  {
    "id": "94",
    "recall": "NATIVE AMERICANS SUICIDE",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "When assessing suicide risk in Native American/Alaska Native populations, which cultural factor contributes to elevated suicide rates?",
    "options": [
      "Genetic predisposition to impulsivity independent of environment",
      "Holistic worldview viewing death as part of natural/spiritual balance combined with historical trauma",
      "Complete lack of mental health stigma eliminating barriers",
      "Religious prohibition against seeking mental health treatment"
    ],
    "correctAnswer": 1,
    "rationale": "Native American/Alaska Native populations have among the highest suicide rates in the U.S., particularly among youth. Contributing factors include: holistic cosmology viewing death as part of natural/spiritual cycles (potentially reducing fear of death), historical and intergenerational trauma (forced relocation, boarding schools, cultural genocide, ongoing discrimination), loss of traditional lands and cultural practices, poverty, substance use, limited mental health access, and social marginalization. Option B captures this complex interplay. Option A oversimplifies to genetics. Option C is incorrect—stigma exists and creates barriers. Option D is inaccurate—many seek traditional healing. The PMHNP should provide culturally adapted suicide prevention incorporating traditional healing practices, community elders, cultural identity strengthening, and trauma-informed care. (CDC Suicide Data, Cultural Psychiatry Literature, SAMHSA Guidelines)"
  },
  {
    "id": "95",
    "recall": "CULTURAL COMPETENCE",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "When assessing a patient who engages in culturally specific rituals such as singing traditional songs before sleep, what is the PMHNP's first step?",
    "options": [
      "Redirect the patient to evidence-based Western sleep hygiene practices only",
      "Assess whether the behavior represents a culture-bound syndrome or normative cultural/spiritual practice",
      "Immediately discontinue the ritual as interfering with treatment",
      "Provide CBT for insomnia without addressing cultural context"
    ],
    "correctAnswer": 1,
    "rationale": "Cultural assessment must precede intervention to distinguish between: (1) normative cultural/spiritual practices that should be supported, (2) culture-bound syndromes requiring culturally adapted treatment, and (3) mental disorders that transcend culture requiring evidence-based treatment. Option B is correct. The DSM-5-TR Cultural Formulation Interview guides this assessment. The PMHNP should explore cultural meaning, function, and context of the behavior with curiosity and respect. Option A dismisses cultural practices and damages alliance. Option C demonstrates cultural incompetence. Option D ignores cultural factors affecting treatment engagement and efficacy. Integrating cultural practices with evidence-based care optimizes outcomes. Cultural humility requires ongoing self-reflection and learning. (DSM-5-TR Cultural Formulation, Cultural Competence Standards)"
  },
  {
    "id": "96",
    "recall": "PATIENT HAS RING",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "A patient wears a culturally significant ring that has spiritual meaning. Nursing staff requests removal per standard policy. What is the PMHNP's most appropriate action?",
    "options": [
      "Enforce hospital policy and remove the ring immediately",
      "Secure the ring in the nurse's station safe during the stay",
      "Educate staff about the cultural significance and advocate for accommodation unless safety risk exists",
      "Ask family to take the item home"
    ],
    "correctAnswer": 2,
    "rationale": "The PMHNP has a responsibility to advocate for culturally sensitive care, educate staff about cultural humility and competence, and facilitate accommodations for culturally/spiritually significant objects unless genuine safety concerns exist (e.g., risk for self-harm with sharp objects, choking hazard). Option C balances cultural respect with safety. The PMHNP should explore the item's significance with the patient, assess safety collaboratively, and work with the team to honor cultural practices within the therapeutic environment. Option A demonstrates cultural insensitivity and rigid policy adherence over patient-centered care. Options B and D are overly restrictive without assessing safety need. Respecting cultural objects promotes therapeutic alliance, reduces distress, and supports recovery. (ANA Code of Ethics, Culturally Competent Care Standards)"
  },
  {
    "id": "97",
    "recall": "CHILD IS DYING",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "When a child is actively dying in a hospital setting, what is the most appropriate approach regarding parental presence?",
    "options": [
      "Limit parental presence to reduce their emotional distress",
      "Allow and encourage parents to be with the child during the dying process",
      "Encourage parents to leave the room to remember the child as healthy",
      "Move the child to a separate isolated area away from parents"
    ],
    "correctAnswer": 1,
    "rationale": "Family-centered palliative and end-of-life care principles emphasize allowing and supporting parental presence during a child's death. Being present allows parents to provide comfort, say goodbye, create meaningful memories, and facilitates healthy grieving and closure. Option B is correct. This approach aligns with ethical principles of family autonomy, compassionate care, and recognition of parental rights and needs. Option A is paternalistic and denies parents their right to be with their child. Option C makes assumptions about parental needs. Option D is isolating and traumatic. The PMHNP should prepare parents for what to expect, provide emotional support, facilitate cultural/spiritual rituals, ensure pain/symptom management, and offer bereavement resources. (Pediatric Palliative Care Guidelines, Family-Centered Care Principles)"
  },
  {
    "id": "98",
    "recall": "INTERPRETER",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "A non-English-speaking patient presents with social isolation and depression symptoms. What is the most appropriate action to ensure effective communication?",
    "options": [
      "Allow family members to serve as interpreters for convenience",
      "Request a certified professional medical interpreter",
      "Use yes/no questions only to simplify communication",
      "Observe nonverbal behavior without conducting verbal interview"
    ],
    "correctAnswer": 1,
    "rationale": "The Joint Commission and federal law (Title VI of Civil Rights Act) require healthcare facilities to provide certified professional medical interpreters for patients with limited English proficiency (LEP) to ensure accurate communication, informed consent, and quality care. Option B is correct. Professional interpreters are trained in medical terminology, confidentiality, and cultural mediation. Option A violates confidentiality, creates role confusion, and risks inaccurate translation (family may filter, minimize, or misunderstand). Options C and D provide inadequate assessment and violate communication standards. Telephone or video interpretation services should be available 24/7. Using untrained interpreters compromises care quality, safety, and violates patient rights. (TJC Standards, Title VI Civil Rights Act)"
  },
  {
    "id": "99",
    "recall": "HISPANIC PATIENT LOST LOVED ONE",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "A Hispanic patient presents with severe stomachache and body pain following the death of a loved one. Medical workup is unremarkable. What is the PMHNP's most culturally appropriate response?",
    "options": [
      "Order extensive abdominal imaging and gastrointestinal referral immediately",
      "Suspect malingering or factitious disorder",
      "Validate the somatic expression of grief and assess for culture-bound syndromes",
      "Tell the patient the pain is \"all in your head\" and unrelated to grief"
    ],
    "correctAnswer": 2,
    "rationale": "Many Hispanic/Latino cultures express psychological distress including grief through somatic symptoms—a culturally normative, meaningful expression of emotional pain. Culture-bound syndromes in Latino populations include 'susto' (fright sickness causing physical symptoms), 'ataque de nervios' (attack of nerves with somatic manifestations), and somatization of grief. Option C is correct—the PMHNP should validate the patient's experience, assess cultural meaning, provide culturally congruent bereavement support, and avoid premature extensive medical workup without red flags. Option A leads to unnecessary testing and medicalization. Option B is culturally insensitive and inaccurate. Option D is dismissive and damages therapeutic alliance. The DSM-5-TR includes cultural concepts of distress to guide assessment. (DSM-5-TR Cultural Formulation, Latino Mental Health Literature)"
  },
  {
    "id": "100",
    "recall": "NIGERIAN TEEN SOMATIC SYMPTOMS",
    "domain": "Diagnosis and Treatment",
    "question": "A Nigerian adolescent presents with vague somatic complaints including head pressure, blurred vision, and difficulty concentrating following recent immigration to the United States. The most likely explanation is:",
    "options": [
      "Factitious disorder",
      "Culture-bound syndrome such as \"brain fag\"",
      "Malingering for secondary gain",
      "Panic disorder with typical Western presentation"
    ],
    "correctAnswer": 1,
    "rationale": "\"Brain fag syndrome\" is a culture-bound syndrome originally described in West African students (particularly Nigerian) characterized by somatic complaints of head and neck pressure, blurred vision, burning sensations, difficulty concentrating, and memory problems, typically related to academic stress or cultural transition. The syndrome represents a culturally shaped expression of anxiety, depression, or adjustment difficulties. Option B is correct. This is not malingering (Option C) or factitious disorder (Option A) but a genuine culturally influenced presentation of distress. Option D imposes Western diagnostic categories without cultural consideration. The PMHNP should conduct cultural assessment, explore migration stress and acculturation challenges, provide culturally adapted therapy, and consider treatment addressing underlying anxiety or depression with cultural sensitivity. (DSM-5-TR Glossary of Cultural Concepts of Distress, Cross-Cultural Psychiatry)"
  }
];

// Replace questions 26-100 (indices 25-99)
for (let i = 0; i < 75; i++) {
  allQuestions[25 + i] = enhanced[i];
}

// Save
fs.writeFileSync('questions.json', JSON.stringify(allQuestions, null, 2));
console.log('✓ Successfully enhanced questions 26-100');
console.log('✓ Total questions:', allQuestions.length);
console.log('✓ Enhanced so far: 100/373 (27%)');
console.log('✓ Remaining to enhance: questions 101-373 (273 questions)');
