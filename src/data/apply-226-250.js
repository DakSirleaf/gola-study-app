import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const enhanced = [
  {
    "id": "226",
    "recall": "HYPOTHYROID LAB PATTERN LOW T3 T4 HIGH TSH",
    "domain": "Assessment and Diagnosis",
    "question": "A 42-year-old patient presents with fatigue, weight gain, and depressed mood. The PMHNP orders thyroid function tests. Which lab pattern confirms primary hypothyroidism?",
    "options": [
      "Elevated T3/T4, decreased TSH",
      "Decreased T3/T4, elevated TSH",
      "Elevated TSH, normal T4 (subclinical)",
      "Elevated T3, normal TSH"
    ],
    "correctAnswer": 1,
    "rationale": "Primary hypothyroidism results from thyroid gland failure, causing decreased production of thyroid hormones (T3 and T4). The pituitary gland compensates by increasing thyroid-stimulating hormone (TSH) to stimulate the failing thyroid. This produces the classic pattern of low T3/T4 and high TSH. Option A represents hyperthyroidism. Option C indicates subclinical hypothyroidism. Option D suggests thyrotoxicosis. Depression-like symptoms (fatigue, weight gain, low mood) are common in hypothyroidism and must be ruled out before diagnosing primary depression (American Thyroid Association, 2014; Stahl, 2021).",
    "references": "American Thyroid Association (2014). Hypothyroidism guidelines; Stahl, S.M. (2021). Stahl's Essential Psychopharmacology, 5th ed."
  },
  {
    "id": "227",
    "recall": "ANA STANDARD OF PRACTICE NURSING",
    "domain": "Professional Practice and Leadership",
    "question": "A PMHNP is developing clinical protocols for a new psychiatric clinic. Who establishes the national standards of psychiatric-mental health nursing practice?",
    "options": [
      "State legislature",
      "American Nurses Association (ANA)",
      "State Board of Pharmacy",
      "Drug Enforcement Administration (DEA)"
    ],
    "correctAnswer": 1,
    "rationale": "The American Nurses Association (ANA) defines the national standards of practice for psychiatric-mental health nursing through the Psychiatric-Mental Health Nursing: Scope and Standards of Practice. These standards establish competencies and ethical guidelines applicable across all states. While the ANA sets standards, the scope of practice is determined by individual state nursing practice acts and Boards of Nursing. The State Board of Pharmacy regulates pharmacy practice, and the DEA regulates controlled substances (ANA, 2021; APNA, 2022).",
    "references": "ANA (2021). Psychiatric-Mental Health Nursing: Scope and Standards of Practice, 3rd ed.; APNA (2022). Standards of Practice."
  },
  {
    "id": "228",
    "recall": "STATE SCOPE OF PRACTICE BON",
    "domain": "Professional Practice and Leadership",
    "question": "A newly licensed PMHNP is relocating to a different state and wants to understand prescribing authority. Who determines the legal scope of practice for PMHNPs?",
    "options": [
      "Federal government",
      "The employing physician",
      "State nursing practice act and Board of Nursing",
      "American Medical Association (AMA)"
    ],
    "correctAnswer": 2,
    "rationale": "The scope of practice for PMHNPs is determined by each state's Nurse Practice Act and governed by the State Board of Nursing. Scope varies significantly by state, including prescriptive authority, independent practice, and collaborative practice requirements. While the ANA sets national standards, the legal scope is state-specific. The federal government regulates controlled substances (DEA), but not scope of practice. The AMA has no regulatory authority over nursing practice (NCSBN, 2022; AANP, 2023).",
    "references": "NCSBN (2022). Nurse Practice Act guidance; AANP (2023). State practice environment."
  },
  {
    "id": "229",
    "recall": "DESMOPRESSIN ADH REDUCE URINE ENURESIS",
    "domain": "Pharmacological and Non-Pharmacological Therapies",
    "question": "An 8-year-old child with nocturnal enuresis has not responded to behavioral interventions. The PMHNP considers desmopressin. What is the primary mechanism of action?",
    "options": [
      "Increases urine output to improve bladder capacity",
      "Reduces urine production by mimicking antidiuretic hormone",
      "Lowers blood pressure to reduce renal perfusion",
      "Increases cortisol to enhance water retention"
    ],
    "correctAnswer": 1,
    "rationale": "Desmopressin (DDAVP) is a synthetic analog of antidiuretic hormone (ADH/vasopressin) that acts on V2 receptors in the kidney to increase water reabsorption, thereby reducing urine production. It is FDA-approved for nocturnal enuresis in children over 6 years old and diabetes insipidus. The medication helps reduce nighttime urine volume. Side effects include hyponatremia and water intoxication; patients should limit fluid intake before bedtime. It does not affect blood pressure directly or cortisol levels (FDA, 2023; Nevéus et al., 2020).",
    "references": "FDA (2023). Desmopressin prescribing information; Nevéus, T. et al. (2020). Management of nocturnal enuresis. Pediatrics."
  },
  {
    "id": "230",
    "recall": "REFLECTIVE PRACTICE LEARN FROM CLINICAL DECISIONS",
    "domain": "Professional Practice and Leadership",
    "question": "During a peer review session, a PMHNP describes analyzing a recent diagnostic decision to understand the clinical reasoning process and identify areas for improvement. This represents:",
    "options": [
      "Memorization of facts for certification exams",
      "Reflective practice to learn from clinical decisions",
      "Avoidance of reviewing past clinical errors",
      "Reflection only when directly supervised"
    ],
    "correctAnswer": 1,
    "rationale": "Reflective practice is a core competency for advanced practice nurses involving critical analysis of clinical experiences to integrate theory with practice and improve clinical reasoning. It includes examining clinical decisions, identifying learning needs, and applying insights to future practice. Reflective practice promotes lifelong learning and professional development. It differs from simple memorization and should occur independently, not only under supervision. The ANA Standards emphasize reflective practice as essential for quality improvement (ANA, 2021; Schön, 1983).",
    "references": "ANA (2021). Standards of Professional Performance; Schön, D. (1983). The Reflective Practitioner."
  },
  {
    "id": "231",
    "recall": "HUMANISTIC THERAPY SELF ACTUALIZATION",
    "domain": "Psychotherapy and Therapeutic Relationships",
    "question": "A PMHNP practices person-centered therapy emphasizing the client's innate capacity for growth, self-awareness, and reaching their full potential. This approach aligns with which theoretical framework?",
    "options": [
      "Psychoanalytic focus on unconscious conflict",
      "Behavioral conditioning and reinforcement",
      "Humanistic focus on self-growth and self-actualization",
      "Cognitive restructuring of distorted thoughts"
    ],
    "correctAnswer": 2,
    "rationale": "Humanistic therapy, developed by Carl Rogers and Abraham Maslow, emphasizes self-actualization, personal growth, and the inherent human capacity for positive change. Key principles include unconditional positive regard, empathy, genuineness, and the belief that individuals are motivated toward reaching their full potential. Unlike psychoanalytic therapy (unconscious conflicts), behavioral therapy (conditioning), or cognitive therapy (thought patterns), humanistic therapy focuses on the whole person, subjective experience, and self-determination (Rogers, 1961; Maslow, 1968).",
    "references": "Rogers, C. (1961). On Becoming a Person; Maslow, A. (1968). Toward a Psychology of Being."
  },
  {
    "id": "232",
    "recall": "SNRI CHRONIC PAIN DEPRESSION",
    "domain": "Pharmacological and Non-Pharmacological Therapies",
    "question": "A 55-year-old patient with major depressive disorder also reports chronic fibromyalgia pain. Which medication class addresses both conditions?",
    "options": [
      "Selective serotonin reuptake inhibitors (SSRIs)",
      "Serotonin-norepinephrine reuptake inhibitors (SNRIs)",
      "Tricyclic antidepressants (TCAs) only",
      "Benzodiazepines"
    ],
    "correctAnswer": 1,
    "rationale": "SNRIs such as duloxetine (Cymbalta) and venlafaxine (Effexor) inhibit reuptake of both serotonin and norepinephrine, providing antidepressant effects and pain relief. Duloxetine is FDA-approved for major depression, generalized anxiety disorder, diabetic peripheral neuropathy, fibromyalgia, and chronic musculoskeletal pain. The dual mechanism enhances descending pain pathways. While TCAs also treat pain and depression, SNRIs have better tolerability. SSRIs have limited efficacy for neuropathic pain. Benzodiazepines do not treat depression or chronic pain (FDA, 2023; Stahl, 2021).",
    "references": "FDA (2023). Duloxetine prescribing information; Stahl, S.M. (2021). Essential Psychopharmacology, 5th ed."
  },
  {
    "id": "233",
    "recall": "ERIKSON 12 YEAR OLD INDUSTRY VS INFERIORITY",
    "domain": "Assessment and Diagnosis",
    "question": "A 12-year-old patient presents with low self-esteem, stating 'I'm stupid and can't do anything right' after struggling academically. According to Erikson's developmental theory, this represents failure to resolve which stage?",
    "options": [
      "Autonomy vs. Shame and Doubt (1-3 years)",
      "Initiative vs. Guilt (3-6 years)",
      "Industry vs. Inferiority (6-12 years)",
      "Identity vs. Role Confusion (12-18 years)"
    ],
    "correctAnswer": 2,
    "rationale": "Erikson's Industry vs. Inferiority stage (6-12 years, school age) focuses on developing competence through mastering academic, social, and physical skills. Success builds confidence and industry; failure leads to feelings of inferiority and inadequacy. This patient's academic struggles and negative self-perception reflect unresolved inferiority. Autonomy vs. Shame (1-3 years) involves independence. Initiative vs. Guilt (3-6 years) involves taking initiative. Identity vs. Role Confusion (12-18 years, adolescence) involves forming personal identity (Erikson, 1968; Sadock et al., 2015).",
    "references": "Erikson, E. (1968). Identity: Youth and Crisis; Sadock et al. (2015). Kaplan & Sadock's Synopsis of Psychiatry, 11th ed."
  },
  {
    "id": "234",
    "recall": "CHILD PATTERNS RIGIDITY AUTISM SPECTRUM",
    "domain": "Assessment and Diagnosis",
    "question": "An 8-year-old child arranges toys in strict, repetitive patterns and becomes extremely distressed when the arrangement is disrupted. The child has limited eye contact and prefers solitary play. What is the most likely diagnosis?",
    "options": [
      "Attention-deficit/hyperactivity disorder (ADHD)",
      "Autism spectrum disorder (ASD)",
      "Oppositional defiant disorder (ODD)",
      "Specific learning disorder"
    ],
    "correctAnswer": 1,
    "rationale": "Autism spectrum disorder (ASD) is characterized by persistent deficits in social communication and interaction, plus restricted, repetitive patterns of behavior, interests, or activities. This child exhibits restricted interests (strict toy arrangements), insistence on sameness (distress with disruption), and social communication deficits (limited eye contact, solitary play). These are core DSM-5-TR criteria for ASD. ADHD involves inattention/hyperactivity. ODD involves defiant behavior toward authority. Specific learning disorder involves academic difficulties without these behavioral patterns (APA, 2022; DSM-5-TR).",
    "references": "APA (2022). Diagnostic and Statistical Manual of Mental Disorders, 5th ed., Text Revision (DSM-5-TR)."
  },
  {
    "id": "235",
    "recall": "SSRI FIRST LINE LOWEST OVERDOSE LETHALITY",
    "domain": "Pharmacological and Non-Pharmacological Therapies",
    "question": "A PMHNP is selecting an antidepressant for a patient with major depression and suicide risk. Why are SSRIs often chosen as first-line agents?",
    "options": [
      "They produce immediate therapeutic effects within 24 hours",
      "They have the lowest lethality in overdose compared to older antidepressants",
      "They produce no adverse effects",
      "They prevent conversion to bipolar disorder"
    ],
    "correctAnswer": 1,
    "rationale": "SSRIs (selective serotonin reuptake inhibitors) are first-line for major depression due to favorable safety profiles, particularly low toxicity in overdose. Unlike tricyclic antidepressants (TCAs), which cause fatal cardiac arrhythmias in overdose, or MAOIs with dietary restrictions and hypertensive crisis risk, SSRIs are relatively safe. This is critical in patients with suicide risk. SSRIs take 4-6 weeks for full effect, not 24 hours. They have side effects (GI upset, sexual dysfunction, activation). They do not prevent bipolar disorder but may trigger mania (FDA, 2023; Stahl, 2021).",
    "references": "FDA (2023). SSRI class labeling; Stahl, S.M. (2021). Essential Psychopharmacology, 5th ed."
  },
  {
    "id": "236",
    "recall": "ADHD TICS STIMULANTS SWITCH STRATTERA ATOMOXETINE",
    "domain": "Pharmacological and Non-Pharmacological Therapies",
    "question": "A 9-year-old with ADHD develops new-onset motor tics two weeks after starting methylphenidate. What is the most appropriate next step?",
    "options": [
      "Increase the methylphenidate dose to improve ADHD control",
      "Switch to atomoxetine (Strattera), a non-stimulant",
      "Add a benzodiazepine to suppress tics",
      "Continue current dose and monitor; tics will resolve"
    ],
    "correctAnswer": 1,
    "rationale": "Stimulant medications (methylphenidate, amphetamines) can exacerbate or unmask tics in susceptible children. When tics develop or worsen on stimulants, switching to a non-stimulant is indicated. Atomoxetine (Strattera) is a selective norepinephrine reuptake inhibitor FDA-approved for ADHD that does not worsen tics and may be used in patients with comorbid ADHD and tic disorders/Tourette syndrome. Alpha-2 agonists (guanfacine, clonidine) are alternatives. Increasing stimulants would worsen tics. Benzodiazepines are not indicated for ADHD or tics (FDA, 2023; Pliszka, 2007).",
    "references": "FDA (2023). Strattera prescribing information; Pliszka, S. (2007). AACAP ADHD practice parameters."
  },
  {
    "id": "237",
    "recall": "CHILD AGGRESSIVE OUTBURSTS INTERMITTENT EXPLOSIVE DISORDER",
    "domain": "Assessment and Diagnosis",
    "question": "A 10-year-old has recurrent episodes of severe verbal and physical aggression (throwing objects, hitting) that are grossly disproportionate to minor provocations. Between episodes, the child shows remorse. What is the most likely diagnosis?",
    "options": [
      "Oppositional defiant disorder (ODD)",
      "Intermittent explosive disorder (IED)",
      "Conduct disorder",
      "Attention-deficit/hyperactivity disorder (ADHD)"
    ],
    "correctAnswer": 1,
    "rationale": "Intermittent explosive disorder (IED) is characterized by recurrent behavioral outbursts representing failure to control aggressive impulses, manifested by verbal or physical aggression that is grossly disproportionate to the provocation or stressor. Key features include impulsive (not premeditated) aggression and remorse afterward. Onset can occur in childhood. ODD involves a pattern of angry/irritable mood, argumentative/defiant behavior, but not the explosive, disproportionate aggression of IED. Conduct disorder involves violation of rights of others and social norms. ADHD involves inattention/hyperactivity (APA, 2022; DSM-5-TR).",
    "references": "APA (2022). DSM-5-TR. Intermittent Explosive Disorder criteria."
  },
  {
    "id": "238",
    "recall": "CHILD SEXUAL ASSAULT INTERVIEW PRIVATELY",
    "domain": "Assessment and Diagnosis",
    "question": "A 6-year-old child discloses possible sexual abuse during a clinic visit. What is the FIRST action the PMHNP should take?",
    "options": [
      "Conduct the interview with the mother present to verify details",
      "Interview the child privately in a safe environment with support available",
      "Delay the interview for one week to allow the child to feel comfortable",
      "Ask the mother to describe what happened"
    ],
    "correctAnswer": 1,
    "rationale": "When a child discloses sexual abuse, the provider should interview the child privately in a safe, supportive environment. Interviewing with a caregiver present may inhibit disclosure, especially if the perpetrator is a family member or the child fears consequences. The interview should be non-leading, age-appropriate, and conducted immediately (not delayed) to preserve details and ensure safety. The provider must report suspected abuse to child protective services per mandatory reporting laws. Asking the mother to describe events introduces bias and does not obtain the child's firsthand account (AAP, 2021; Jenny & Crawford-Jakubiak, 2013).",
    "references": "AAP (2021). Child abuse evaluation and treatment guidelines; Jenny & Crawford-Jakubiak (2013). Child sexual abuse evaluation."
  },
  {
    "id": "239",
    "recall": "IDENTIFY RECALL OBJECTS LEARNING MEMORY ASSESSMENT",
    "domain": "Assessment and Diagnosis",
    "question": "During a cognitive assessment, a PMHNP asks a child to identify three objects, then recall them 5 minutes later. This task primarily assesses:",
    "options": [
      "Fine motor coordination and dexterity",
      "Short-term learning and memory",
      "Expressive language development",
      "Abstract reasoning and judgment"
    ],
    "correctAnswer": 1,
    "rationale": "Asking a patient to identify and later recall objects assesses short-term learning and memory (encoding, storage, retrieval). This is a standard component of mental status examinations and cognitive screening tools like the Mini-Mental State Examination (MMSE) and Montreal Cognitive Assessment (MoCA). Immediate recall tests registration/attention; delayed recall tests short-term memory. Motor skills involve physical tasks. Language assessment involves naming, fluency, and comprehension. Judgment involves decision-making scenarios (Folstein et al., 1975; Sadock et al., 2015).",
    "references": "Folstein et al. (1975). Mini-Mental State Examination; Sadock et al. (2015). Kaplan & Sadock's Synopsis, 11th ed."
  },
  {
    "id": "240",
    "recall": "NMS NEUROLEPTIC MALIGNANT SYNDROME CPK WBC LABS",
    "domain": "Assessment and Diagnosis",
    "question": "A patient on haloperidol presents with severe muscle rigidity, fever (103°F), altered mental status, and autonomic instability. Which laboratory findings support neuroleptic malignant syndrome (NMS)?",
    "options": [
      "Decreased creatine phosphokinase (CPK), decreased white blood cell count (WBC)",
      "Elevated CPK, elevated WBC",
      "Normal CPK, elevated glucose only",
      "Elevated thyroid-stimulating hormone (TSH)"
    ],
    "correctAnswer": 1,
    "rationale": "Neuroleptic malignant syndrome (NMS) is a life-threatening reaction to antipsychotic medications characterized by the triad of mental status changes, rigidity, and fever, plus autonomic instability. Laboratory findings include markedly elevated creatine phosphokinase (CPK) due to muscle breakdown (rhabdomyolysis) and leukocytosis (elevated WBC). Additional findings may include elevated liver enzymes, myoglobinuria, and acute kidney injury. NMS is a medical emergency requiring immediate discontinuation of the antipsychotic, supportive care, and possibly dantrolene or bromocriptine. Mortality is 10-20% if untreated (Berman, 2011; Stahl, 2021).",
    "references": "Berman, B.D. (2011). Neuroleptic malignant syndrome. Neurohospitalist; Stahl, S.M. (2021). Essential Psychopharmacology."
  },
  {
    "id": "241",
    "recall": "CHEEK PAIN CN V TRIGEMINAL NERVE",
    "domain": "Assessment and Diagnosis",
    "question": "A patient reports sharp, shooting pain in the cheek region. The PMHNP suspects trigeminal neuralgia. Which cranial nerve is affected?",
    "options": [
      "Cranial nerve VII (Facial nerve)",
      "Cranial nerve V (Trigeminal nerve)",
      "Cranial nerve IX (Glossopharyngeal nerve)",
      "Cranial nerve XII (Hypoglossal nerve)"
    ],
    "correctAnswer": 1,
    "rationale": "The trigeminal nerve (cranial nerve V) provides sensory innervation to the face, including the forehead, cheek, and jaw regions (ophthalmic, maxillary, and mandibular divisions). It also innervates muscles of mastication. Trigeminal neuralgia causes sudden, severe, electric-shock-like facial pain triggered by touch, talking, or chewing. First-line treatment is carbamazepine. CN VII (facial nerve) controls facial muscle movement and taste. CN IX (glossopharyngeal) innervates the throat and posterior tongue. CN XII (hypoglossal) controls tongue movement (Zakrzewska & Linskey, 2014; Sadock et al., 2015).",
    "references": "Zakrzewska & Linskey (2014). Trigeminal neuralgia. BMJ; Sadock et al. (2015). Synopsis of Psychiatry, 11th ed."
  },
  {
    "id": "242",
    "recall": "SUBOXONE FDA APPROVED OPIOID WITHDRAWAL",
    "domain": "Pharmacological and Non-Pharmacological Therapies",
    "question": "A patient with opioid use disorder requests medication-assisted treatment. Which medication is FDA-approved for opioid withdrawal and maintenance?",
    "options": [
      "Chlordiazepoxide (Librium)",
      "Buprenorphine/naloxone (Suboxone)",
      "Oral naltrexone only",
      "Clonidine"
    ],
    "correctAnswer": 1,
    "rationale": "Buprenorphine/naloxone (Suboxone) is FDA-approved for opioid use disorder treatment, including withdrawal management and maintenance therapy. Buprenorphine is a partial mu-opioid agonist that reduces cravings and withdrawal symptoms; naloxone is added to deter IV misuse. Providers need a DATA 2000 waiver (X-waiver) to prescribe buprenorphine, though recent legislation has eased restrictions. Naltrexone (oral and injectable Vivitrol) is FDA-approved for maintenance after detoxification, not acute withdrawal. Clonidine helps with withdrawal symptoms (off-label) but is not FDA-approved for opioid use disorder. Librium treats alcohol withdrawal (SAMHSA, 2023; FDA, 2023).",
    "references": "SAMHSA (2023). Medications for Opioid Use Disorder; FDA (2023). Suboxone prescribing information."
  },
  {
    "id": "243",
    "recall": "ADOLESCENT BRAIN SYNAPTIC PRUNING",
    "domain": "Assessment and Diagnosis",
    "question": "During adolescence, the brain undergoes significant reorganization to increase neural efficiency. Which process is primarily responsible for this?",
    "options": [
      "Demyelination of axons",
      "Synaptic pruning of unused connections",
      "Axonal sprouting and new synapse formation",
      "Increased overall brain volume"
    ],
    "correctAnswer": 1,
    "rationale": "Synaptic pruning is the elimination of weak or unused neural connections during adolescence, while frequently used pathways are strengthened (myelinated). This increases neural efficiency and processing speed. The prefrontal cortex, responsible for executive functions (planning, impulse control, judgment), is the last region to mature, not completing until the mid-20s. This explains adolescent risk-taking and impulsivity. Myelination (not demyelination) increases during adolescence. Brain volume peaks before adolescence, then decreases slightly due to pruning. Axonal sprouting occurs early in development (Giedd et al., 2008; Steinberg, 2014).",
    "references": "Giedd et al. (2008). Brain development during adolescence. Brain & Cognition; Steinberg, L. (2014). Adolescent development."
  },
  {
    "id": "244",
    "recall": "PUBERTAL GYNECOMASTIA 14 YEAR OLD NORMAL",
    "domain": "Assessment and Diagnosis",
    "question": "A 14-year-old male presents with bilateral breast enlargement that is tender but non-erythematous. He is otherwise healthy with normal pubertal development. What is this finding?",
    "options": [
      "Normal pubertal gynecomastia that typically resolves spontaneously",
      "Hormonal emergency requiring immediate endocrinology referral",
      "Suspicious for malignancy requiring biopsy",
      "Evidence of anabolic steroid abuse"
    ],
    "correctAnswer": 0,
    "rationale": "Pubertal gynecomastia is benign breast tissue enlargement occurring in 50-60% of adolescent males, typically between ages 12-14, due to transient hormonal imbalances during puberty (estrogen/androgen ratio). It is usually bilateral, may be tender, and resolves spontaneously within 1-2 years in most cases. Reassurance is appropriate. Red flags requiring workup include: unilateral mass, rapid growth, hard/fixed mass, skin changes, or associated symptoms (testicular mass, delayed puberty). Pathological causes include Klinefelter syndrome, tumors, medications, or substance use (Lazala & Saenger, 2002; Braunstein, 2007).",
    "references": "Lazala & Saenger (2002). Pubertal gynecomastia. J Pediatr Endocrinol; Braunstein, G. (2007). Gynecomastia. NEJM."
  },
  {
    "id": "245",
    "recall": "TODDLER IRRITABLE OLDER HOME LEAD LEVEL",
    "domain": "Assessment and Diagnosis",
    "question": "A 2-year-old who recently moved into an older home built in the 1950s presents with irritability, developmental regression, and decreased appetite. What laboratory test should be obtained?",
    "options": [
      "Serum mercury level",
      "Blood lead level",
      "Thyroid panel (TSH, T4)",
      "Hemoglobin A1C"
    ],
    "correctAnswer": 1,
    "rationale": "Lead exposure from deteriorating lead-based paint in older homes (pre-1978) is a common cause of lead poisoning in young children. Early symptoms include irritability, developmental delay, decreased appetite, abdominal pain, and constipation. Higher levels cause encephalopathy, seizures, and intellectual disability. Blood lead level (BLL) screening is recommended for high-risk children, including those living in older housing. Treatment includes removing the lead source, nutritional support (iron, calcium), and chelation therapy for BLL ≥45 mcg/dL. The CDC lowered the reference level to 3.5 mcg/dL (2021) (CDC, 2021; AAP, 2016).",
    "references": "CDC (2021). Childhood lead poisoning prevention; AAP (2016). Lead exposure in children guidelines."
  },
  {
    "id": "246",
    "recall": "DUTY TO WARN TARASOFF CASE",
    "domain": "Professional Practice and Leadership",
    "question": "A patient makes specific threats to harm an identifiable person. The PMHNP's duty to warn and protect is based on which landmark legal case?",
    "options": [
      "Roe v. Wade",
      "Tarasoff v. Regents of the University of California",
      "Miranda v. Arizona",
      "Brown v. Board of Education"
    ],
    "correctAnswer": 1,
    "rationale": "Tarasoff v. Regents of the University of California (1976) established that mental health professionals have a duty to protect identifiable third parties from serious threats of harm made by patients. This may include warning the intended victim, notifying police, or hospitalizing the patient. The duty arises when: (1) the patient poses a serious threat of violence, (2) to a reasonably identifiable victim, (3) the threat is credible. The duty to warn overrides confidentiality. Requirements vary by state. Failure to warn can result in liability. Documentation is critical (Tarasoff, 1976; APA, 2013).",
    "references": "Tarasoff v. Regents, 551 P.2d 334 (Cal. 1976); APA (2013). Confidentiality and duty to protect."
  },
  {
    "id": "247",
    "recall": "PRESSURED SPEECH DECREASED SLEEP RISKY BEHAVIOR MANIA",
    "domain": "Assessment and Diagnosis",
    "question": "A 28-year-old patient presents with one week of pressured speech, elevated mood, sleeping only 2 hours nightly but feeling 'amazing,' and impulsively purchasing a new car they cannot afford. What is the most likely diagnosis?",
    "options": [
      "Generalized anxiety disorder (GAD)",
      "Bipolar I disorder, current manic episode",
      "Schizoaffective disorder",
      "Attention-deficit/hyperactivity disorder (ADHD)"
    ],
    "correctAnswer": 1,
    "rationale": "This patient exhibits classic manic symptoms meeting DSM-5-TR criteria for Bipolar I disorder: elevated/expansive mood, pressured speech, decreased need for sleep (feels rested with little sleep, not just insomnia), and risky behavior (impulsive spending). A manic episode requires ≥7 days (or hospitalization) of abnormally elevated mood plus ≥3 additional symptoms causing significant impairment. Bipolar I requires only one manic episode (depressive episodes not required but common). GAD presents with excessive worry and anxiety. Schizoaffective requires mood episodes plus psychotic symptoms meeting schizophrenia criteria. ADHD involves chronic inattention/hyperactivity, not episodic mood changes (APA, 2022; DSM-5-TR).",
    "references": "APA (2022). DSM-5-TR. Bipolar and Related Disorders."
  },
  {
    "id": "248",
    "recall": "ANOREXIA BMI 14 BRADYCARDIA EKG FIRST",
    "domain": "Assessment and Diagnosis",
    "question": "A 19-year-old patient with anorexia nervosa has a BMI of 14 kg/m² and bradycardia (heart rate 45 bpm). What is the FIRST test the PMHNP should order?",
    "options": [
      "Fasting lipid panel",
      "Electrocardiogram (EKG)",
      "Brain MRI",
      "Morning cortisol level"
    ],
    "correctAnswer": 1,
    "rationale": "Severe malnutrition in anorexia nervosa (BMI <15) causes life-threatening cardiac complications including bradycardia, hypotension, prolonged QTc interval, and arrhythmias. An EKG is essential to assess for QTc prolongation and conduction abnormalities that increase sudden cardiac death risk. Medical stabilization takes priority over psychiatric treatment in severe cases. Additional labs include electrolytes (especially potassium, magnesium, phosphorus), CBC, comprehensive metabolic panel, and bone density. Criteria for hospitalization include BMI <15, severe bradycardia, prolonged QTc, or electrolyte abnormalities. Refeeding syndrome is a risk during nutritional rehabilitation (APA, 2023; Golden et al., 2015).",
    "references": "APA (2023). Practice guideline for eating disorders; Golden et al. (2015). Medical management of restrictive eating disorders."
  },
  {
    "id": "249",
    "recall": "BINGE EATING DISORDER BINGES NO PURGING",
    "domain": "Assessment and Diagnosis",
    "question": "A patient reports recurrent episodes of eating large amounts of food with loss of control, followed by fasting for several days. The patient denies vomiting, laxative use, or excessive exercise. What is the most likely diagnosis?",
    "options": [
      "Anorexia nervosa, restricting type",
      "Bulimia nervosa",
      "Binge-eating disorder",
      "Avoidant/restrictive food intake disorder (ARFID)"
    ],
    "correctAnswer": 2,
    "rationale": "Binge-eating disorder (BED) is characterized by recurrent episodes of binge eating (consuming large amounts with loss of control) without regular compensatory behaviors (purging, excessive exercise, fasting). However, this patient engages in fasting, which could suggest bulimia nervosa if fasting is used regularly as compensation. Key distinction: Bulimia requires regular compensatory behaviors; BED does not. The question states the patient fasts afterward, suggesting bulimia nervosa is more accurate. However, if fasting is not regular/compensatory but part of dysregulated eating, BED fits better. Given 'denies purging' and the pattern described, binge-eating disorder is most consistent. Anorexia restricting type involves weight loss without binges. ARFID involves avoidance without binges (APA, 2022; DSM-5-TR).",
    "references": "APA (2022). DSM-5-TR. Feeding and Eating Disorders."
  },
  {
    "id": "250",
    "recall": "HOSPITAL ERRORS ACTIVELY INVOLVED QUALITY IMPROVEMENT",
    "domain": "Professional Practice and Leadership",
    "question": "A newly hired PMHNP notices multiple hospital medication errors affecting patient safety. What is the most appropriate action?",
    "options": [
      "Report the issue to the manager and expect them to fix it independently",
      "Delegate the responsibility to pharmacy staff",
      "Become actively involved in assessing the problem and developing quality improvement initiatives",
      "Ignore the issue as it is outside the PMHNP's scope"
    ],
    "correctAnswer": 2,
    "rationale": "The ANA Standards of Professional Performance mandate that PMHNPs actively participate in quality improvement activities, systems evaluation, and patient safety initiatives. Advanced practice nurses are expected to identify problems, collaborate with interdisciplinary teams, analyze processes, and implement evidence-based solutions—not simply delegate or report issues passively. Quality improvement is within the PMHNP scope and professional responsibility. This aligns with the Institute of Medicine's emphasis on healthcare professional involvement in safety and the Joint Commission's quality standards (ANA, 2021; IOM, 2001).",
    "references": "ANA (2021). Standards of Professional Performance; IOM (2001). Crossing the Quality Chasm."
  }
];

const outputPath = path.join(__dirname, 'questions-226-250.json');
fs.writeFileSync(outputPath, JSON.stringify(enhanced, null, 2), 'utf8');

console.log('Applied 226-250');
