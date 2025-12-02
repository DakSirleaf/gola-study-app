import fs from 'fs';

const enhanced = [
  {
    "id": "151",
    "recall": "PCP FALSE POSITIVE",
    "domain": "Advanced Pharmacology",
    "question": "A 42-year-old male with major depressive disorder presents to the clinic for a routine visit. He has been stable on venlafaxine (Effexor) 150 mg daily for 6 months. His employer requires a urine drug screen (UDS), which returns positive for phencyclidine (PCP). The patient adamantly denies any illicit substance use and appears genuinely confused. Which medication is the most likely cause of this false-positive result?",
    "options": [
      "Sertraline (Zoloft)",
      "Venlafaxine (Effexor)",
      "Lithium",
      "Escitalopram (Lexapro)"
    ],
    "correctAnswer": 1,
    "rationale": "Venlafaxine (Effexor) and its active metabolite O-desmethylvenlafaxine (ODV) are well-documented causes of false-positive PCP results on immunoassay-based urine drug screens. The structural similarity between venlafaxine metabolites and PCP can trigger cross-reactivity in screening tests. If a false positive is suspected, confirmatory testing using gas chromatography-mass spectrometry (GC-MS) should be performed to differentiate true PCP use from medication interference. Other medications known to cause false positives include: bupropion (false-positive for amphetamines), trazodone (false-positive for amphetamines), and dextromethorphan (false-positive for PCP). Sertraline, lithium, and escitalopram are not associated with false-positive PCP results. This case underscores the importance of understanding drug-test limitations and advocating for patients when false positives occur. (References: Saitman et al., 2014, Clinical Chemistry; FDA prescribing information for venlafaxine)"
  },
  {
    "id": "152",
    "recall": "UNILATERAL WEAKNESS",
    "domain": "Pathophysiology and Assessment",
    "question": "A 58-year-old female presents to the emergency department with sudden onset of right-sided arm and leg weakness. She has a history of hypertension and type 2 diabetes. CT scan and MRI of the brain rule out acute stroke. Her neurologist suspects a functional neurological disorder. Which brain region is most associated with voluntary motor control and would be implicated if this were an organic cause of unilateral weakness?",
    "options": [
      "Cerebellum",
      "Primary motor cortex (frontal lobe)",
      "Occipital lobe",
      "Hippocampus"
    ],
    "correctAnswer": 1,
    "rationale": "The primary motor cortex, located in the precentral gyrus of the frontal lobe, is responsible for voluntary motor control. Damage to the motor cortex on one side of the brain results in contralateral (opposite-side) weakness or paralysis due to the crossing of motor fibers in the medullary pyramids (decussation). Unilateral motor weakness with negative stroke imaging may suggest functional neurological symptom disorder (conversion disorder), but organic causes must be ruled out first. The cerebellum coordinates movement and balance but does not cause unilateral weakness; cerebellar lesions typically cause ipsilateral ataxia. The occipital lobe processes visual information and is not involved in motor control. The hippocampus is critical for memory formation, not motor function. Understanding neuroanatomy is essential for PMHNPs to differentiate organic from functional neurological presentations. (References: Kandel et al., Principles of Neural Science; DSM-5-TR)"
  },
  {
    "id": "153",
    "recall": "2 YEAR OLD LEAD",
    "domain": "Assessment and Diagnosis",
    "question": "A 2-year-old boy is brought to the clinic by his mother due to increased irritability, developmental regression, and decreased appetite. The family recently moved into an older home built in the 1950s. The child has been observed putting paint chips in his mouth. What is the most appropriate first step in evaluation?",
    "options": [
      "Begin play therapy",
      "Assess serum lead levels",
      "Start a stimulant medication trial",
      "Refer for autism spectrum disorder testing"
    ],
    "correctAnswer": 1,
    "rationale": "Lead exposure is a significant public health concern, particularly in children living in older homes built before 1978 when lead-based paint was banned. Clinical manifestations of lead toxicity in young children include irritability, developmental delays, anorexia, abdominal pain, and neurological impairment. Pica behavior (ingesting non-food items such as paint chips) is both a risk factor for and a symptom of lead poisoning. The most appropriate first step is to assess serum lead levels via venous blood draw; a blood lead level (BLL) of 5 mcg/dL or higher warrants intervention according to CDC guidelines. Play therapy, stimulant medication, and autism testing do not address the urgent medical concern of potential lead toxicity. Early detection and chelation therapy (if indicated) can prevent irreversible cognitive and developmental damage. PMHNPs must maintain a high index of suspicion for environmental toxins when evaluating behavioral and developmental changes in children. (References: CDC Childhood Lead Poisoning Prevention Program; AAP Guidelines on Lead Screening, 2021)"
  },
  {
    "id": "154",
    "recall": "AUTISM 22 MONTH OLD",
    "domain": "Assessment and Diagnosis",
    "question": "A 22-month-old child is brought to the clinic by parents concerned about developmental delays. The child does not speak any words, avoids eye contact, does not respond to his name, never developed a social smile, and spends hours lining up toy cars in rigid patterns. He becomes extremely upset if the toys are moved. What is the most likely diagnosis?",
    "options": [
      "Childhood-onset fluency disorder (stuttering)",
      "Autism spectrum disorder (ASD)",
      "Intellectual disability (intellectual developmental disorder)",
      "Reactive attachment disorder"
    ],
    "correctAnswer": 1,
    "rationale": "This child demonstrates core features of autism spectrum disorder (ASD) as defined by DSM-5-TR: (1) persistent deficits in social communication and interaction (lack of eye contact, no social smile, does not respond to name, absent joint attention), and (2) restricted, repetitive patterns of behavior (lining up toys, rigidity, distress with change). Symptoms must be present in early childhood and cause functional impairment. The absence of speech at 22 months and lack of social reciprocity are red flags. Early diagnosis and intervention (e.g., Applied Behavior Analysis, speech therapy) significantly improve outcomes. Childhood-onset fluency disorder involves stuttering but does not explain social deficits. Intellectual disability may co-occur with ASD but does not account for the repetitive behaviors and social communication deficits. Reactive attachment disorder arises from neglect/maltreatment and involves disinhibited or inhibited attachment behaviors, not the repetitive behaviors seen in ASD. PMHNPs should use standardized screening tools such as the Modified Checklist for Autism in Toddlers (M-CHAT-R/F) for early detection. (References: DSM-5-TR; AAP Autism Screening Guidelines; Hyman et al., 2020, Pediatrics)"
  },
  {
    "id": "155",
    "recall": "LITHIUM INDOCIN LAMICTAL",
    "domain": "Advanced Pharmacology",
    "question": "A 48-year-old male with bipolar I disorder is stable on lithium 900 mg daily (therapeutic level 0.9 mEq/L) and lamotrigine 200 mg daily. He develops acute gout and his primary care provider prescribes indomethacin (Indocin). What is the PMHNP's primary concern?",
    "options": [
      "Increased risk of lamotrigine toxicity",
      "Increased risk of lithium toxicity",
      "Development of Stevens-Johnson syndrome",
      "Mild gastrointestinal upset only"
    ],
    "correctAnswer": 1,
    "rationale": "Nonsteroidal anti-inflammatory drugs (NSAIDs) such as indomethacin, ibuprofen, and naproxen significantly decrease renal clearance of lithium by reducing glomerular filtration rate and increasing proximal tubule reabsorption. This interaction can rapidly elevate lithium levels into the toxic range (>1.5 mEq/L), causing tremor, ataxia, confusion, seizures, and potentially life-threatening complications such as arrhythmias and renal failure. Aspirin and acetaminophen do not significantly affect lithium levels and are safer alternatives for pain management. The PMHNP should contact the prescriber to discuss alternative analgesics, increase monitoring of lithium levels, and educate the patient about signs of lithium toxicity. Indomethacin does not interact significantly with lamotrigine. While NSAIDs can cause gastrointestinal irritation, the most serious concern in this case is lithium toxicity. PMHNPs must be vigilant about drug-drug interactions, particularly with narrow therapeutic index medications like lithium. (References: FDA lithium prescribing information; Stahl's Essential Psychopharmacology; Juurlink et al., 2004, Archives of Internal Medicine)"
  },
  {
    "id": "156",
    "recall": "ZIMBABWE THINKING TOO MUCH",
    "domain": "Cultural and Social Considerations",
    "question": "A 35-year-old female patient originally from Zimbabwe presents to the clinic reporting that she has been 'thinking too much' and feels physically exhausted. She describes ruminating over family stressors and experiences headaches, body aches, and difficulty sleeping. What is the most appropriate interpretation of her complaint?",
    "options": [
      "Delusions of thought broadcasting consistent with psychosis",
      "Cognitive decline suggestive of early dementia",
      "Anxiety or stress-related condition expressed through a cultural idiom of distress",
      "Manic episode with flight of ideas"
    ],
    "correctAnswer": 2,
    "rationale": "'Thinking too much' is a well-documented cultural idiom of distress prevalent in many African and Caribbean cultures, including Zimbabwe. It describes psychological distress, worry, rumination, and stress, often accompanied by somatic symptoms such as headaches, fatigue, and insomnia. It does not indicate psychosis, cognitive impairment, or mania. Cultural idioms of distress are culturally specific ways of expressing suffering and must be understood within the patient's cultural context. The DSM-5-TR includes a Cultural Formulation Interview (CFI) to help clinicians understand how culture shapes the patient's experience of distress. Misinterpreting cultural idioms can lead to misdiagnosis and inappropriate treatment. The PMHNP should explore the patient's stressors, validate her experience, and offer culturally sensitive interventions such as cognitive-behavioral therapy, relaxation techniques, or community support. Thought broadcasting is a psychotic symptom involving the belief that others can hear one's thoughts. Flight of ideas involves rapid, tangential speech seen in mania. Cognitive decline involves progressive memory and functional impairment, which is not indicated here. (References: DSM-5-TR Cultural Formulation; Patel et al., 2014, Global Mental Health; Abramowitz et al., 2014, Transcultural Psychiatry)"
  },
  {
    "id": "157",
    "recall": "ORBITOFRONTAL IMPULSIVITY",
    "domain": "Pathophysiology and Assessment",
    "question": "A 32-year-old male with a history of traumatic brain injury presents with impaired impulse control, poor decision-making, and socially inappropriate behavior. Neuroimaging reveals damage to a specific brain region. Which area is most associated with these deficits?",
    "options": [
      "Occipital lobe",
      "Orbitofrontal cortex",
      "Hippocampus",
      "Medulla oblongata"
    ],
    "correctAnswer": 1,
    "rationale": "The orbitofrontal cortex (OFC), part of the prefrontal cortex located above the orbits of the eyes, is critical for impulse control, decision-making, emotional regulation, and social behavior. Damage to the OFC results in disinhibition, impulsivity, poor judgment, emotional lability, and socially inappropriate actions. The classic case of Phineas Gage, who suffered frontal lobe damage in 1848, demonstrated how OFC injury leads to profound personality and behavioral changes. The OFC integrates emotional and sensory information to guide behavior and is heavily implicated in conditions such as antisocial personality disorder, substance use disorders, and impulse control disorders. The occipital lobe processes visual information and is not involved in impulse control. The hippocampus is essential for memory consolidation. The medulla oblongata controls autonomic functions such as breathing and heart rate. Understanding the neuroanatomical basis of behavior is essential for PMHNPs in assessing and managing patients with brain injuries and behavioral disturbances. (References: Kandel et al., Principles of Neural Science; Damasio, 1994, Descartes' Error; Rolls, 2004, Nature Reviews Neuroscience)"
  },
  {
    "id": "158",
    "recall": "CLOCK DRAWING EXECUTIVE",
    "domain": "Assessment and Diagnosis",
    "question": "A 68-year-old female with concerns about memory is asked to draw a clock showing a specific time. She struggles with organizing the numbers and placing the hands correctly. Impairment on the clock-drawing test is most associated with dysfunction in which brain region?",
    "options": [
      "Temporal lobe",
      "Dorsolateral prefrontal cortex",
      "Brainstem",
      "Primary visual cortex (occipital lobe)"
    ],
    "correctAnswer": 1,
    "rationale": "The clock-drawing test is a widely used cognitive screening tool that assesses multiple domains, particularly executive function, visuospatial skills, and motor planning. The dorsolateral prefrontal cortex (DLPFC) is essential for executive functions such as planning, organization, working memory, and task sequencing. Impairment on clock-drawing tasks often indicates DLPFC dysfunction, commonly seen in Alzheimer's disease, vascular dementia, and frontotemporal dementia. The test is quick, easy to administer, and sensitive to early cognitive decline. The temporal lobe is primarily involved in memory and language; damage may impair recall but not the organizational aspects of clock drawing. The brainstem controls vital autonomic functions and is not involved in higher-order cognition. The primary visual cortex processes visual input but not the planning required for clock drawing. PMHNPs should incorporate brief cognitive assessments like the clock-drawing test, Mini-Mental State Examination (MMSE), and Montreal Cognitive Assessment (MoCA) into routine evaluations of older adults. (References: Shulman et al., 1993, Journal of the American Geriatrics Society; Straus & Sherman, 2006, CMAJ; DSM-5-TR)"
  },
  {
    "id": "159",
    "recall": "ATIVAN THEN GEODON",
    "domain": "Psychopharmacology and Crisis Intervention",
    "question": "A 26-year-old male with schizophrenia presents to the emergency department in severe agitation, pacing, yelling, and threatening staff. He is given lorazepam (Ativan) 2 mg IM with no improvement after 30 minutes. What is the most appropriate next step?",
    "options": [
      "Repeat lorazepam 2 mg orally",
      "Provide de-escalation and supportive therapy only",
      "Administer IM ziprasidone (Geodon)",
      "Discharge the patient home"
    ],
    "correctAnswer": 2,
    "rationale": "When benzodiazepines alone fail to control acute agitation in a patient with psychosis, the next step is to administer an intramuscular antipsychotic such as ziprasidone (Geodon), haloperidol, or olanzapine. Ziprasidone IM is FDA-approved for acute agitation in schizophrenia and has a favorable safety profile. However, it is contraindicated in patients with prolonged QTc, so an EKG should be obtained if time permits. Importantly, IM olanzapine (Zyprexa) should NOT be combined with benzodiazepines within one hour due to the risk of severe hypotension and respiratory depression (FDA black box warning). Repeating oral lorazepam is unlikely to be effective if IM administration failed, and oral medication is inappropriate for a severely agitated, uncooperative patient. De-escalation techniques are important but insufficient when safety is at risk. Discharge is inappropriate for a patient in acute crisis. PMHNPs must be skilled in managing acute agitation using the least restrictive, safest interventions while maintaining patient and staff safety. (References: FDA prescribing information for ziprasidone and olanzapine; APA Practice Guidelines for Schizophrenia; Wilson et al., 2012, Journal of Clinical Psychiatry)"
  },
  {
    "id": "160",
    "recall": "MAOI WASHOUT",
    "domain": "Advanced Pharmacology",
    "question": "A 55-year-old female with treatment-resistant depression has been on phenelzine (Nardil), a monoamine oxidase inhibitor (MAOI), for 8 weeks without improvement. The PMHNP plans to switch her to sertraline (Zoloft). How long must the patient wait after discontinuing the MAOI before initiating the SSRI?",
    "options": [
      "3 days",
      "1 week",
      "2 weeks (14 days)",
      "6 weeks"
    ],
    "correctAnswer": 2,
    "rationale": "Monoamine oxidase inhibitors (MAOIs) such as phenelzine, tranylcypromine, and isocarboxazid require a 14-day (2-week) washout period before initiating a selective serotonin reuptake inhibitor (SSRI) or other serotonergic agent to prevent potentially fatal serotonin syndrome. MAOIs irreversibly inhibit monoamine oxidase enzymes, and it takes approximately 14 days for the body to regenerate sufficient enzyme activity. Combining an MAOI with an SSRI can cause excessive serotonin accumulation, leading to serotonin syndrome, characterized by agitation, hyperthermia, muscle rigidity, autonomic instability, seizures, and potentially death. The exception is fluoxetine (Prozac), which requires a 5-6 week washout when switching TO an MAOI due to its long half-life and active metabolite (norfluoxetine). When switching FROM an SSRI to an MAOI, a 2-week washout is standard (5 weeks for fluoxetine). PMHNPs must carefully manage medication transitions to avoid dangerous interactions. (References: FDA MAOI and SSRI prescribing information; Stahl's Essential Psychopharmacology; Boyer & Shannon, 2005, NEJM Serotonin Syndrome Review)"
  },
  {
    "id": "161",
    "recall": "GENDER DYSPHORIA ADOLESCENT",
    "domain": "Ethics and Developmental Considerations",
    "question": "A 15-year-old assigned female at birth comes to the clinic alone and confides, 'I've always felt like I'm really a boy inside. I want to talk about this, but please don't tell my parents yet.' What is the most appropriate response by the PMHNP?",
    "options": [
      "Inform the parents immediately without the adolescent's consent",
      "Respect confidentiality and explore the adolescent's feelings and experiences",
      "Tell the adolescent they cannot make decisions about gender identity until age 18",
      "Insist that parents must be present for all future appointments"
    ],
    "correctAnswer": 1,
    "rationale": "Adolescents have a right to confidential mental health care, particularly regarding sensitive issues such as gender identity, sexual orientation, and reproductive health, unless there is imminent risk of harm. The PMHNP should respect the adolescent's confidentiality, explore their feelings, provide education, and offer supportive, gender-affirming care. Gender identity is a deeply personal aspect of self and can be understood and articulated at various developmental stages. Forcing disclosure to parents without the adolescent's consent violates trust and may cause psychological harm, though the PMHNP should encourage family involvement when the adolescent feels safe. Gender-affirming care, which may include social transition, puberty blockers, or hormone therapy, is supported by major medical organizations including the American Academy of Pediatrics, the Endocrine Society, and WPATH (World Professional Association for Transgender Health). Dismissing the adolescent's identity or imposing arbitrary age restrictions is not appropriate. PMHNPs should provide a safe, nonjudgmental space for exploration and connect adolescents with appropriate resources. (References: AAP Policy Statement on Transgender Youth, 2018; WPATH Standards of Care, Version 8; ANA Code of Ethics)"
  },
  {
    "id": "162",
    "recall": "ENCOPRESIS",
    "domain": "Assessment and Diagnosis",
    "question": "A 7-year-old boy is brought to the clinic by his parents due to repeated episodes of fecal soiling in his underwear. The child appears embarrassed, and the parents express frustration. What is the most appropriate first step in management?",
    "options": [
      "Punish the child for inappropriate behavior",
      "Start stimulant laxatives immediately without further assessment",
      "Assess parental understanding and educate about encopresis",
      "Refer for behavioral therapy only without medical evaluation"
    ],
    "correctAnswer": 2,
    "rationale": "Encopresis is the repeated voluntary or involuntary passage of feces in inappropriate places in children aged 4 years or older. It is often due to chronic constipation with overflow incontinence. Parents frequently misinterpret encopresis as willful misbehavior, leading to punishment and shame, which worsens the problem. The first step is to assess parental understanding of the condition and provide education about the physiological basis (often fecal impaction and rectal distension leading to loss of sphincter control). A thorough history, physical exam, and possible abdominal X-ray should be performed to assess for impaction. Management includes disimpaction (if needed), maintenance laxatives (e.g., polyethylene glycol), behavioral interventions (scheduled toilet sits, positive reinforcement), and family education. Punishment is contraindicated as it increases shame and anxiety. Starting laxatives without assessment may be inappropriate if there is no impaction or if an underlying medical cause (e.g., Hirschsprung disease) is present. Behavioral therapy alone is insufficient without addressing the underlying constipation. PMHNPs should collaborate with pediatricians and provide compassionate, comprehensive care. (References: DSM-5-TR; NASPGHAN Guidelines on Constipation and Encopresis; Tabbers et al., 2014, Journal of Pediatric Gastroenterology and Nutrition)"
  },
  {
    "id": "163",
    "recall": "PTSD CORE SYMPTOMS",
    "domain": "Assessment and Diagnosis",
    "question": "A 34-year-old military veteran returns from deployment and reports recurrent nightmares about combat, vivid flashbacks triggered by loud noises, and intrusive memories that he cannot control. Which core symptom cluster of PTSD do these symptoms represent?",
    "options": [
      "Euphoria and grandiosity",
      "Intrusive memories and re-experiencing symptoms",
      "Grandiosity and inflated self-esteem",
      "Elevated libido and hypersexuality"
    ],
    "correctAnswer": 1,
    "rationale": "Post-Traumatic Stress Disorder (PTSD) is characterized by four core symptom clusters per DSM-5-TR: (1) Intrusion symptoms (flashbacks, nightmares, intrusive memories, psychological/physiological distress to trauma reminders); (2) Avoidance of trauma-related stimuli; (3) Negative alterations in cognition and mood (e.g., inability to recall key aspects of trauma, negative beliefs, persistent negative emotions, detachment); (4) Alterations in arousal and reactivity (hypervigilance, exaggerated startle, irritability, sleep disturbances). The veteran's symptoms clearly represent intrusion/re-experiencing, which is one of the most distressing and characteristic features of PTSD. Euphoria, grandiosity, and elevated libido are associated with manic episodes in bipolar disorder, not PTSD. Evidence-based treatments for PTSD include trauma-focused cognitive-behavioral therapy (TF-CBT), prolonged exposure therapy (PE), eye movement desensitization and reprocessing (EMDR), and pharmacotherapy with SSRIs (sertraline, paroxetine) or SNRIs (venlafaxine). PMHNPs should screen for PTSD using tools like the PTSD Checklist for DSM-5 (PCL-5) and provide trauma-informed care. (References: DSM-5-TR; VA/DoD Clinical Practice Guideline for PTSD, 2017; APA Practice Guideline for PTSD, 2017)"
  },
  {
    "id": "164",
    "recall": "BIPOLAR MANIA",
    "domain": "Assessment and Diagnosis",
    "question": "A 28-year-old female presents to the emergency department brought by family due to 5 days of markedly elevated mood, decreased need for sleep (sleeping only 2 hours per night), pressured speech, and impulsive behaviors including spending $10,000 on online shopping. She believes she is destined to become a famous author despite never having written before. What is the most likely diagnosis?",
    "options": [
      "Generalized anxiety disorder",
      "Bipolar I disorder, current episode manic",
      "Schizoid personality disorder",
      "Major depressive disorder with anxious distress"
    ],
    "correctAnswer": 1,
    "rationale": "This patient meets DSM-5-TR criteria for a manic episode, which requires a distinct period of abnormally and persistently elevated, expansive, or irritable mood and increased goal-directed activity or energy lasting at least 7 days (or any duration if hospitalization is required), plus at least three additional symptoms (four if mood is only irritable): inflated self-esteem or grandiosity, decreased need for sleep, pressured speech, flight of ideas, distractibility, increased goal-directed activity or psychomotor agitation, and excessive involvement in risky activities. The presence of even one full manic episode qualifies for a diagnosis of Bipolar I Disorder. Bipolar II requires hypomania (4+ days) and major depressive episodes but never a full manic episode. Generalized anxiety disorder involves excessive worry, not euphoric mood or grandiosity. Schizoid personality disorder involves social detachment and restricted affect, not mood elevation. Major depressive disorder does not include manic symptoms. First-line treatment for acute mania includes mood stabilizers (lithium, valproate) and/or atypical antipsychotics (olanzapine, risperidone, quetiapine, aripiprazole). Hospitalization may be necessary for safety. (References: DSM-5-TR; APA Practice Guideline for Bipolar Disorder, 2002; Yatham et al., 2018, Bipolar Disorders CANMAT Guidelines)"
  },
  {
    "id": "165",
    "recall": "AUTONOMY",
    "domain": "Ethics and Professional Practice",
    "question": "During a family meeting, a 45-year-old patient states, 'No one ever asks me what I want. Everyone just makes decisions for me.' The PMHNP recognizes this as a violation of which ethical principle?",
    "options": [
      "Justice",
      "Autonomy",
      "Nonmaleficence",
      "Fidelity"
    ],
    "correctAnswer": 1,
    "rationale": "Autonomy is the ethical principle that respects an individual's right to self-determination, informed consent, and participation in decisions affecting their own care. It requires that healthcare providers respect patients' values, preferences, and choices, and involve them meaningfully in treatment planning. Violating autonomy occurs when decisions are made without the patient's input or consent (paternalism). The four core ethical principles in healthcare are: (1) Autonomy (respect for patient self-determination), (2) Beneficence (duty to do good and promote patient welfare), (3) Nonmaleficence (duty to do no harm), and (4) Justice (fair distribution of resources and equitable treatment). Fidelity involves trustworthiness and keeping promises. The PMHNP should respond by validating the patient's feelings, exploring their preferences, and ensuring shared decision-making in future treatment planning. Informed consent is a critical component of autonomy. PMHNPs must provide patients with adequate information, ensure understanding, and obtain voluntary consent for treatments. (References: Beauchamp & Childress, Principles of Biomedical Ethics; ANA Code of Ethics; AANP Code of Ethics)"
  },
  {
    "id": "166",
    "recall": "AUTISM CRITERIA",
    "domain": "Assessment and Diagnosis",
    "question": "A PMHNP is reviewing the DSM-5-TR diagnostic criteria for Autism Spectrum Disorder (ASD). Which statement correctly describes the required criteria?",
    "options": [
      "Delusions, hallucinations, and disorganized speech",
      "Persistent deficits in social communication AND restricted, repetitive patterns of behavior",
      "Progressive memory loss and executive dysfunction",
      "Multiple motor tics and at least one vocal tic"
    ],
    "correctAnswer": 1,
    "rationale": "DSM-5-TR diagnostic criteria for Autism Spectrum Disorder (ASD) require the presence of TWO core domains: (1) Persistent deficits in social communication and social interaction across multiple contexts (deficits in social-emotional reciprocity, nonverbal communication, and developing/maintaining relationships), AND (2) Restricted, repetitive patterns of behavior, interests, or activities (at least 2 of 4: stereotyped/repetitive movements or speech, insistence on sameness/routines, highly restricted/fixated interests, hyper- or hypo-reactivity to sensory input). Symptoms must be present in early childhood (though may not fully manifest until social demands exceed capacities), cause clinically significant impairment, and are not better explained by intellectual disability or global developmental delay (though these can co-occur). Delusions, hallucinations, and disorganized speech characterize schizophrenia spectrum disorders. Progressive memory loss and executive dysfunction suggest neurocognitive disorders (dementia). Motor and vocal tics define Tourette's disorder. PMHNPs should use standardized diagnostic tools such as the Autism Diagnostic Observation Schedule (ADOS-2) and collaborate with multidisciplinary teams for accurate diagnosis and early intervention. (References: DSM-5-TR; Lord et al., 2018, Journal of Child Psychology and Psychiatry; Hyman et al., 2020, Pediatrics AAP Guidelines)"
  },
  {
    "id": "167",
    "recall": "BULIMIA VS ANOREXIA",
    "domain": "Assessment and Diagnosis",
    "question": "A PMHNP student is learning to differentiate eating disorders. Which statement accurately differentiates bulimia nervosa from anorexia nervosa?",
    "options": [
      "Bulimia nervosa includes binge eating without any compensatory behaviors",
      "Patients with anorexia nervosa typically maintain normal body weight",
      "Patients with bulimia nervosa are typically normal weight or overweight, whereas patients with anorexia nervosa have significantly low body weight",
      "Anorexia nervosa is characterized exclusively by binge eating episodes"
    ],
    "correctAnswer": 2,
    "rationale": "The key distinguishing feature between anorexia nervosa and bulimia nervosa is body weight. Anorexia nervosa requires significantly low body weight (BMI typically <18.5 in adults or below expected weight for age/height in children), intense fear of weight gain, and distorted body image. There are two subtypes: restricting type (dietary restriction, excessive exercise) and binge-eating/purging type (regular binge eating and/or purging behaviors). Bulimia nervosa involves recurrent episodes of binge eating followed by inappropriate compensatory behaviors (purging via vomiting, laxatives, diuretics; or non-purging via fasting, excessive exercise) occurring at least once per week for 3 months. Importantly, individuals with bulimia are typically normal weight or overweight. Binge eating disorder involves recurrent binge eating WITHOUT regular compensatory behaviors, leading to distress and often overweight/obesity. Medical complications of anorexia include bradycardia, hypotension, osteoporosis, electrolyte imbalances, and cardiac arrest. Bulimia complications include electrolyte abnormalities (hypokalemia), esophageal tears, dental erosion, and cardiac arrhythmias. Treatment involves nutritional rehabilitation, psychotherapy (CBT, FBT for adolescents), and sometimes medications (SSRIs for bulimia). (References: DSM-5-TR; APA Practice Guideline for Eating Disorders, 2023; Mehler & Brown, 2015, NEJM)"
  },
  {
    "id": "168",
    "recall": "BRAIN CHANGES THROUGH ADOLESCENCE",
    "domain": "Neurodevelopment and Lifespan",
    "question": "A PMHNP is teaching nursing students about adolescent brain development. Which neurodevelopmental process is most characteristic of adolescence?",
    "options": [
      "Rapid hippocampal volumetric expansion",
      "Increased myelination limited to the cerebellum only",
      "Synaptic pruning of unused neural connections to increase neural efficiency",
      "Complete maturation of the prefrontal cortex by age 15"
    ],
    "correctAnswer": 2,
    "rationale": "Adolescence is characterized by extensive synaptic pruning, the process by which unused or weak neural connections are eliminated to increase brain efficiency and strengthen frequently used pathways. This 'use it or lose it' process is driven by experience and is critical for cognitive development. Simultaneously, myelination (the insulation of axons for faster neural transmission) continues throughout adolescence and into the mid-20s, particularly in the prefrontal cortex. The prefrontal cortex, responsible for executive functions such as impulse control, decision-making, and risk assessment, is one of the last brain regions to fully mature, with maturation not complete until approximately age 25. This lag in prefrontal development relative to the earlier maturation of the limbic system (emotional and reward centers) explains adolescents' increased risk-taking and emotional reactivity. The hippocampus continues developing but does not undergo rapid volumetric expansion during adolescence. Myelination is not limited to the cerebellum; it occurs throughout the brain, especially in frontal regions. Understanding adolescent neurodevelopment helps PMHNPs provide developmentally appropriate interventions and education. (References: Giedd et al., 2015, Journal of Adolescent Health; Casey et al., 2008, Developmental Review; Blakemore & Choudhury, 2006, Nature Reviews Neuroscience)"
  },
  {
    "id": "169",
    "recall": "77-YEAR-OLD REFLECTING ON LIFE ACHIEVEMENTS AND REGRETS",
    "domain": "Developmental Theory and Lifespan",
    "question": "A 77-year-old male patient comes to therapy expressing concern about his legacy. He reflects on his life's accomplishments, relationships, and regrets. According to Erik Erikson's theory of psychosocial development, which stage is this patient navigating?",
    "options": [
      "Industry vs. Inferiority",
      "Autonomy vs. Shame and Doubt",
      "Integrity vs. Despair",
      "Initiative vs. Guilt"
    ],
    "correctAnswer": 2,
    "rationale": "According to Erik Erikson's theory of psychosocial development, Integrity vs. Despair is the eighth and final stage, occurring from age 65 until death. In this stage, individuals engage in life review, reflecting on accomplishments, relationships, and life choices. Successfully resolving this stage leads to ego integrity—a sense of fulfillment, wisdom, and acceptance of one's life as meaningful. Failure to resolve this stage results in despair—feelings of regret, bitterness, and fear of death. Therapeutic interventions for older adults in this stage include life review therapy, reminiscence therapy, and meaning-centered psychotherapy. Industry vs. Inferiority (ages 6-12) involves developing competence and mastery. Autonomy vs. Shame and Doubt (ages 1-3) focuses on developing independence. Initiative vs. Guilt (ages 3-6) involves taking initiative and leadership. Understanding developmental stages helps PMHNPs provide age-appropriate, empathic care and address existential concerns common in older adulthood. (References: Erikson, 1950, Childhood and Society; Sneed & Whitbourne, 2003, Journal of Adult Development; Butler, 1963, Life Review Therapy)"
  },
  {
    "id": "170",
    "recall": "BOWEN FAMILY THERAPY",
    "domain": "Psychotherapy and Theoretical Frameworks",
    "question": "A PMHNP trained in Bowen Family Systems Therapy is working with a patient who struggles to maintain emotional balance when family conflicts arise. In Bowen theory, the concept of self-differentiation refers to:",
    "options": [
      "Maintaining rigid emotional boundaries and cutting off all family contact",
      "The ability to separate one's emotional functioning from the family emotional system while remaining connected",
      "Avoiding all communication with family members",
      "Punishing family members for maladaptive behaviors"
    ],
    "correctAnswer": 1,
    "rationale": "In Bowen Family Systems Therapy, self-differentiation is the ability to maintain a clear sense of self, think independently, and regulate one's own emotions even when emotionally connected to one's family of origin. A well-differentiated person can balance autonomy and intimacy, think rationally under stress, and avoid becoming overly reactive or fused with family members' emotions. Low differentiation leads to emotional fusion, where individuals are highly reactive to family dynamics and struggle to maintain their own identity and emotional regulation. Self-differentiation does NOT mean emotional cutoff (severing contact with family), which Bowen viewed as a dysfunctional pseudo-solution that increases anxiety. Other key Bowen concepts include triangulation (involving a third party to reduce anxiety between two people), multigenerational transmission (patterns passed down through generations), and the family projection process (parents projecting anxiety onto a child). PMHNPs using family systems approaches should help clients increase differentiation, understand intergenerational patterns, and reduce emotional reactivity. (References: Bowen, 1978, Family Therapy in Clinical Practice; Kerr & Bowen, 1988, Family Evaluation; Nichols & Davis, 2020, Family Therapy: Concepts and Methods)"
  },
  {
    "id": "171",
    "recall": "THERAPY FOCUS",
    "domain": "Psychotherapy and Theoretical Frameworks",
    "question": "A PMHNP student is studying different psychotherapy modalities. Humanistic therapy, as developed by Carl Rogers, focuses primarily on:",
    "options": [
      "Gaining insight through interpretation of unconscious conflicts",
      "Identifying and challenging cognitive distortions",
      "Facilitating self-growth, self-actualization, and providing unconditional positive regard",
      "Behavioral conditioning using reinforcement and punishment"
    ],
    "correctAnswer": 2,
    "rationale": "Humanistic therapy, pioneered by Carl Rogers (person-centered therapy) and Abraham Maslow, emphasizes the individual's inherent capacity for self-growth, self-actualization, and healing. Core principles include: (1) Unconditional positive regard—accepting and valuing the client without judgment; (2) Empathy—deeply understanding the client's subjective experience; (3) Congruence/Genuineness—the therapist being authentic and transparent. Humanistic therapy is non-directive and client-centered, trusting the client to find their own solutions. It contrasts with psychoanalytic therapy, which focuses on unconscious conflicts and interpretation; cognitive-behavioral therapy (CBT), which targets cognitive distortions and maladaptive behaviors; and behaviorism, which uses conditioning and reinforcement. Humanistic approaches are particularly effective for individuals seeking personal growth, identity exploration, and meaning-making. Motivational interviewing (MI), commonly used in substance use treatment, incorporates humanistic principles. PMHNPs should be familiar with multiple therapeutic modalities and match interventions to patient needs and preferences. (References: Rogers, 1951, Client-Centered Therapy; Maslow, 1968, Toward a Psychology of Being; Cooper et al., 2013, The Handbook of Person-Centred Psychotherapy and Counselling)"
  },
  {
    "id": "172",
    "recall": "THERAPY MEANING AND RESPONSIBILITY",
    "domain": "Psychotherapy and Theoretical Frameworks",
    "question": "A PMHNP is describing existential therapy to a patient. Which statement best describes this therapeutic approach?",
    "options": [
      "It focuses on behavioral reinforcement and punishment to shape behavior",
      "It emphasizes meaning-making, personal freedom, responsibility, and facing existential anxiety",
      "It analyzes unconscious conflicts and childhood experiences exclusively",
      "It focuses solely on skills training and symptom reduction"
    ],
    "correctAnswer": 1,
    "rationale": "Existential therapy, rooted in existential philosophy (Kierkegaard, Nietzsche, Heidegger, Sartre), focuses on fundamental human concerns: meaning, freedom, responsibility, isolation, death, and existential anxiety. Key concepts include: (1) Meaning-making—helping individuals create purpose in life; (2) Freedom and responsibility—recognizing that we are free to choose and responsible for our choices; (3) Existential anxiety—the natural anxiety that arises from confronting life's uncertainties and mortality; (4) Authenticity—living genuinely rather than conforming to external expectations. Existential therapy is particularly helpful for individuals facing life transitions, loss, terminal illness, or identity crises. Viktor Frankl's logotherapy, Irvin Yalom's existential psychotherapy, and meaning-centered psychotherapy for cancer patients are prominent examples. It differs from behaviorism (reinforcement), psychoanalysis (unconscious conflicts), and purely symptom-focused approaches. PMHNPs using existential frameworks help patients explore values, confront mortality, and find meaning despite suffering. (References: Yalom, 1980, Existential Psychotherapy; Frankl, 1946, Man's Search for Meaning; May, 1953, The Meaning of Anxiety; van Deurzen & Adams, 2016, Skills in Existential Counselling & Psychotherapy)"
  },
  {
    "id": "173",
    "recall": "FAMILY THERAPY TECHNIQUE",
    "domain": "Psychotherapy and Theoretical Frameworks",
    "question": "A PMHNP trained in structural family therapy uses a specific technique to visually map family relationships, hierarchies, and boundaries. Which technique is this?",
    "options": [
      "Exposure hierarchy",
      "Thought logs and cognitive restructuring",
      "Family mapping and genograms",
      "Free association"
    ],
    "correctAnswer": 2,
    "rationale": "Structural family therapy, developed by Salvador Minuchin, focuses on family organization, including hierarchies, subsystems, boundaries, and alignments. Family mapping (also called structural mapping) and genograms are key assessment tools. A genogram is a visual representation of family structure across multiple generations, showing relationships, patterns, medical/psychiatric histories, and conflicts. Structural mapping diagrams current family organization, identifying enmeshed (overly close, diffuse boundaries) or disengaged (distant, rigid boundaries) relationships, cross-generational coalitions, and inappropriate hierarchies (e.g., a child in a parental role). The therapist works to restructure dysfunctional patterns, strengthen boundaries, and establish appropriate hierarchies. Exposure hierarchy is a CBT technique for anxiety disorders involving gradual exposure to feared stimuli. Thought logs are used in CBT to identify and challenge cognitive distortions. Free association is a psychoanalytic technique where patients say whatever comes to mind to access unconscious material. PMHNPs conducting family therapy should be skilled in genogram construction and structural assessment to identify and address relational dynamics. (References: Minuchin, 1974, Families and Family Therapy; McGoldrick et al., 2008, Genograms: Assessment and Intervention; Nichols & Davis, 2020, Family Therapy: Concepts and Methods)"
  },
  {
    "id": "174",
    "recall": "TOOL FOR DELIRIUM ASSESSMENT",
    "domain": "Assessment and Diagnosis",
    "question": "An 82-year-old hospitalized patient develops acute confusion, disorientation, and fluctuating levels of consciousness. The PMHNP needs to assess for delirium. Which tool is most commonly used for this purpose?",
    "options": [
      "Mini-Mental State Examination (MMSE)",
      "Confusion Assessment Method (CAM)",
      "Montreal Cognitive Assessment (MoCA)",
      "Generalized Anxiety Disorder-7 (GAD-7)"
    ],
    "correctAnswer": 1,
    "rationale": "The Confusion Assessment Method (CAM) is the most widely used, validated tool for detecting delirium in clinical settings. The CAM assesses four key features: (1) Acute onset and fluctuating course, (2) Inattention, (3) Disorganized thinking, and (4) Altered level of consciousness. Delirium is diagnosed when features 1 and 2 are present, plus either 3 or 4. Delirium is a medical emergency requiring immediate identification and treatment of underlying causes (infection, metabolic disturbances, medications, hypoxia, etc.). Risk factors include advanced age, dementia, polypharmacy, surgery, and sensory impairment. The MMSE and MoCA assess overall cognitive function but are not specific for delirium and lack sensitivity to acute fluctuations. The GAD-7 screens for generalized anxiety disorder. The CAM-ICU is a variant for intubated ICU patients. Prevention strategies include minimizing sedatives, ensuring adequate hydration, reorientation, sleep hygiene, and early mobilization. PMHNPs should be proficient in delirium screening and management, especially in geriatric and hospitalized populations. (References: Inouye et al., 1990, Annals of Internal Medicine CAM Validation; NICE Guidelines on Delirium, 2019; AGS Beers Criteria, 2023)"
  },
  {
    "id": "175",
    "recall": "8-YEAR-OLD FUNCTIONAL DIFFICULTY IDENTIFY AND RECALL OBJECTS",
    "domain": "Assessment and Diagnosis",
    "question": "An 8-year-old with academic difficulties undergoes neuropsychological testing. The child is asked to identify a series of objects immediately after presentation and again 20 minutes later. This test primarily assesses:",
    "options": [
      "Judgment and decision-making",
      "Executive functioning and planning",
      "Ability to learn and retain new information (short-term memory)",
      "Social reciprocity and communication"
    ],
    "correctAnswer": 2,
    "rationale": "Immediate and delayed recall tests assess the ability to learn new information and retain it over time, which reflects short-term memory and encoding/consolidation processes. Immediate recall tests registration and attention, while delayed recall assesses retention and retrieval after a time interval. Impairment in delayed recall may indicate hippocampal dysfunction (involved in memory consolidation) and is a hallmark of neurocognitive disorders such as Alzheimer's disease. In children, memory deficits may suggest learning disabilities, ADHD, traumatic brain injury, or neurodevelopmental disorders. Judgment and decision-making involve the prefrontal cortex and are assessed through tasks requiring reasoning and problem-solving. Executive functioning includes planning, organization, inhibition, and cognitive flexibility, often assessed via tasks like the Wisconsin Card Sorting Test or Tower of London. Social reciprocity is assessed through observation and tools like the Social Responsiveness Scale (SRS) in autism evaluations. PMHNPs should understand cognitive assessment domains to interpret neuropsychological testing and guide treatment planning. (References: Lezak et al., 2012, Neuropsychological Assessment; Wechsler Memory Scale; Strauss et al., 2006, A Compendium of Neuropsychological Tests)"
  },
  {
    "id": "176",
    "recall": "PATIENT RIGIDITY FEVER CONFUSION AFTER ANTIPSYCHOTIC",
    "domain": "Pharmacology and Medical Emergencies",
    "question": "A 30-year-old male with schizophrenia was started on haloperidol 10 mg daily 5 days ago. He now presents with severe muscle rigidity, fever of 104°F (40°C), confusion, and autonomic instability (tachycardia, labile blood pressure). Which laboratory findings would most support a diagnosis of neuroleptic malignant syndrome (NMS)?",
    "options": [
      "Low potassium and elevated glucose",
      "Elevated creatine phosphokinase (CPK) and leukocytosis (elevated WBC)",
      "Elevated bilirubin and transaminases (AST/ALT)",
      "Decreased hemoglobin and hematocrit (anemia)"
    ],
    "correctAnswer": 1,
    "rationale": "Neuroleptic malignant syndrome (NMS) is a rare but life-threatening adverse reaction to antipsychotic medications, particularly first-generation (typical) antipsychotics like haloperidol, but can occur with any dopamine antagonist including atypical antipsychotics. Clinical features include: hyperthermia, severe muscle rigidity ('lead-pipe' rigidity), altered mental status (confusion, delirium), and autonomic instability (tachycardia, labile blood pressure, diaphoresis). Laboratory findings include markedly elevated creatine phosphokinase (CPK, often >1000 U/L) due to rhabdomyolysis from muscle breakdown, leukocytosis (WBC >15,000), elevated liver enzymes, myoglobinuria, and electrolyte abnormalities. Management involves immediate discontinuation of the antipsychotic, supportive care (IV fluids, cooling measures), and possibly dantrolene or bromocriptine. Complications include acute kidney injury from rhabdomyolysis, respiratory failure, and death. NMS must be differentiated from serotonin syndrome (caused by serotonergic agents, includes hyperreflexia, clonus, GI symptoms) and malignant hyperthermia (rare genetic reaction to anesthetics). Low potassium/high glucose, elevated bilirubin/AST/ALT, and anemia are not characteristic of NMS. PMHNPs must recognize NMS early and initiate emergency treatment. (References: Strawn et al., 2007, CNS Drugs; Berman, 2011, Neurohospitalist Review; FDA antipsychotic safety information)"
  },
  {
    "id": "177",
    "recall": "MEDICATION FOR OPIOID WITHDRAWAL MANAGEMENT",
    "domain": "Addiction and Pharmacology",
    "question": "A 32-year-old male with opioid use disorder presents requesting help with withdrawal symptoms. He reports using heroin daily for 2 years. Which medication is FDA-approved for opioid withdrawal management and maintenance treatment?",
    "options": [
      "Methadone only",
      "Naltrexone",
      "Buprenorphine/naloxone (Suboxone)",
      "Naloxone alone"
    ],
    "correctAnswer": 2,
    "rationale": "Buprenorphine/naloxone (Suboxone) is FDA-approved for both opioid withdrawal management and long-term maintenance treatment of opioid use disorder (OUD). Buprenorphine is a partial mu-opioid receptor agonist that reduces cravings and withdrawal symptoms with lower overdose risk than full agonists. Naloxone is added to deter intravenous misuse; it is not absorbed sublingually but precipitates withdrawal if injected. Buprenorphine can be prescribed in office-based settings by providers with a DEA waiver (X-waiver, though recent regulations have eliminated this requirement for some providers). Methadone is also FDA-approved for OUD but can only be dispensed through federally certified Opioid Treatment Programs (OTPs), not in office-based practice. Naltrexone is an opioid antagonist used for relapse prevention AFTER detoxification (requires 7-10 days opioid-free to avoid precipitated withdrawal); it does not treat acute withdrawal. Naloxone alone is an opioid antagonist used for emergency reversal of opioid overdose, not for withdrawal or maintenance. Medication-assisted treatment (MAT), now called Medications for Opioid Use Disorder (MOUD), combined with counseling and behavioral therapies, is the gold standard for OUD treatment and significantly reduces overdose deaths. (References: FDA buprenorphine prescribing information; SAMHSA TIP 63, 2021; Kampman & Jarvis, 2015, NEJM; ASAM National Practice Guideline for OUD, 2020)"
  },
  {
    "id": "178",
    "recall": "ADOLESCENT INCREASED RISK-TAKING BEHAVIOR",
    "domain": "Neurodevelopment and Lifespan",
    "question": "A PMHNP is educating parents about why their 16-year-old engages in risky behaviors such as reckless driving and experimentation with substances. Which brain process best explains adolescents' increased risk-taking behavior?",
    "options": [
      "The prefrontal cortex is fully mature by age 16, providing complete impulse control",
      "The limbic system matures earlier than the prefrontal cortex, and synaptic pruning outpaces frontal lobe maturity",
      "Adolescents have significantly reduced dopamine receptors, leading to depression",
      "Excess serotonin production causes impulsivity"
    ],
    "correctAnswer": 1,
    "rationale": "Adolescent risk-taking is largely explained by the developmental mismatch between the limbic system (which matures earlier and drives reward-seeking, emotional reactivity, and novelty-seeking) and the prefrontal cortex (which matures later and regulates impulse control, decision-making, and risk assessment). The limbic system, particularly the nucleus accumbens (reward center), becomes highly sensitive to dopamine during adolescence, increasing motivation for rewarding experiences (social interaction, novelty, risk). Meanwhile, the prefrontal cortex continues developing into the mid-20s, resulting in an imbalance: strong drive for rewards without fully developed impulse control. Synaptic pruning during adolescence refines neural networks but can temporarily create vulnerabilities. This neurodevelopmental imbalance explains why adolescents are more prone to risk-taking, peer influence, and impulsive decisions. Dopamine receptors are not significantly reduced; in fact, dopamine activity in reward circuits is heightened. Excess serotonin does not cause impulsivity; low serotonin is more associated with impulsivity and aggression. PMHNPs should educate parents that adolescent behavior is developmentally normal and provide strategies for harm reduction and open communication. (References: Casey et al., 2008, Developmental Review; Steinberg, 2008, Current Directions in Psychological Science; Giedd, 2015, Journal of Adolescent Health)"
  },
  {
    "id": "179",
    "recall": "14-YEAR-OLD MALE BREAST ENLARGEMENT",
    "domain": "Pediatric and Developmental Assessment",
    "question": "A 14-year-old boy presents with bilateral breast enlargement that began 6 months ago. He is embarrassed and concerned about the changes. Physical exam reveals firm, tender, subareolar tissue bilaterally. Tanner stage is 3. What is the most likely explanation?",
    "options": [
      "Klinefelter syndrome",
      "Normal pubertal gynecomastia",
      "Hyperprolactinemia from a pituitary adenoma",
      "Breast cancer"
    ],
    "correctAnswer": 1,
    "rationale": "Pubertal gynecomastia is a common, benign condition affecting up to 50-65% of adolescent males, typically occurring between ages 12-15 (Tanner stages 2-4). It results from a transient imbalance between estrogen and testosterone during puberty. Presentation includes firm, sometimes tender, subareolar breast tissue, usually bilateral but may be asymmetric. Most cases resolve spontaneously within 6-24 months. Management involves reassurance, observation, and addressing psychosocial concerns (embarrassment, body image). Pathological gynecomastia should be suspected if: onset before age 10 or after age 17, rapidly progressive, associated with testicular mass, signs of hypogonadism, or medication/substance use (anabolic steroids, marijuana, spironolactone, antipsychotics). Klinefelter syndrome (47,XXY) causes gynecomastia but also includes small testes, tall stature, and infertility; it is less common. Hyperprolactinemia can cause gynecomastia but would likely present with other symptoms (galactorrhea, headaches, visual changes). Breast cancer is exceedingly rare in adolescent males. Lab workup (testosterone, estradiol, LH, FSH, prolactin, hCG, liver/kidney function) is indicated if examination suggests pathology. PMHNPs should provide education and reassurance to reduce distress. (References: Johnson & Murad, 2009, Mayo Clinic Proceedings; Braunstein, 2007, NEJM; Nordt & DiVasta, 2008, Current Opinion in Pediatrics)"
  },
  {
    "id": "180",
    "recall": "MACROCYTIC ANEMIA WITH NEUROPATHY",
    "domain": "Medical Conditions and Psychiatry",
    "question": "A 62-year-old female with a long history of depression presents with fatigue, weakness, numbness and tingling in her hands and feet, and difficulty with balance. Laboratory results reveal macrocytic anemia (MCV 110 fL). Which vitamin deficiency is the most likely cause?",
    "options": [
      "Iron deficiency",
      "Vitamin B12 (cobalamin) deficiency",
      "Vitamin C deficiency",
      "Calcium deficiency"
    ],
    "correctAnswer": 1,
    "rationale": "Vitamin B12 (cobalamin) deficiency causes macrocytic anemia (enlarged red blood cells, MCV >100 fL) accompanied by neurological symptoms including peripheral neuropathy (paresthesias, numbness, tingling), ataxia, balance problems, cognitive impairment, and in severe cases, subacute combined degeneration of the spinal cord (dorsal and lateral column damage). Common causes include pernicious anemia (autoimmune destruction of gastric parietal cells → lack of intrinsic factor needed for B12 absorption), malabsorption (Crohn's disease, celiac disease, gastric bypass), dietary deficiency (strict veganism), and medications (metformin, proton pump inhibitors). Diagnosis is confirmed by low serum B12 levels (<200 pg/mL) and elevated methylmalonic acid (MMA) and homocysteine. Treatment involves B12 supplementation (oral or intramuscular, depending on severity and cause). Folate deficiency also causes macrocytic anemia but does NOT cause neurological symptoms. Iron deficiency causes microcytic anemia (low MCV). Vitamin C deficiency causes scurvy (bleeding gums, poor wound healing). Calcium deficiency does not cause anemia. PMHNPs should screen for B12 deficiency in older adults, vegetarians, and patients on metformin or PPIs, as untreated deficiency can cause irreversible neurological damage. (References: Stabler, 2013, NEJM; Langan & Goodbred, 2017, American Family Physician; Green & Miller, 2007, Journal of Clinical Pathology)"
  },
  {
    "id": "181",
    "recall": "DEMENTIA TYPE COMPARISON",
    "domain": "Assessment and Diagnosis",
    "question": "A PMHNP is differentiating between types of dementia in an elderly patient. Which clinical finding is most characteristic of Alzheimer's dementia rather than Lewy body dementia?",
    "options": [
      "Prominent visual hallucinations early in the illness",
      "Parkinsonian motor features appearing before or concurrent with cognitive decline",
      "Gradual onset with memory impairment as the primary and earliest symptom",
      "Severe fluctuations in attention and alertness"
    ],
    "correctAnswer": 2,
    "rationale": "Alzheimer's disease is the most common cause of dementia, characterized by insidious onset and gradual, progressive decline, with memory impairment (especially episodic memory and recent events) as the earliest and most prominent symptom. Pathologically, Alzheimer's involves amyloid plaques and neurofibrillary tangles, particularly affecting the hippocampus and temporal lobes. Later stages include language deficits (aphasia), apraxia, agnosia, and executive dysfunction. Lewy body dementia (LBD) is distinguished by: (1) prominent, recurrent visual hallucinations early in the disease; (2) fluctuating cognition and alertness; (3) spontaneous Parkinsonian motor features (rigidity, bradykinesia, tremor); (4) REM sleep behavior disorder; (5) severe sensitivity to antipsychotics. LBD pathology involves alpha-synuclein Lewy bodies in cortical and subcortical regions. Vascular dementia presents with stepwise decline following strokes, focal neurological deficits, and executive dysfunction. Frontotemporal dementia (FTD) involves behavioral changes and language deficits with relative sparing of memory early on. Diagnosis is clinical, supported by neuroimaging (MRI, PET), and neuropsychological testing. Treatment for Alzheimer's includes cholinesterase inhibitors (donepezil, rivastigmine) and memantine; LBD requires cautious use of cholinesterase inhibitors and avoidance of typical antipsychotics due to severe sensitivity. (References: DSM-5-TR; McKhann et al., 2011, Alzheimer's & Dementia Criteria; McKeith et al., 2017, Neurology LBD Consensus Criteria)"
  },
  {
    "id": "182",
    "recall": "ANOREXIA CARDIAC ASSESSMENT",
    "domain": "Medical Complications and Eating Disorders",
    "question": "A 19-year-old female with anorexia nervosa presents with a BMI of 14 kg/m². She reports restricting intake to <500 calories daily and exercising 3 hours per day. In addition to comprehensive metabolic panel and electrolytes, which cardiac test is most essential?",
    "options": [
      "Cardiac stress test",
      "Electrocardiogram (EKG/ECG)",
      "Echocardiogram",
      "24-hour Holter monitor"
    ],
    "correctAnswer": 1,
    "rationale": "Anorexia nervosa poses serious cardiovascular risks, including bradycardia, hypotension, arrhythmias, decreased cardiac muscle mass, mitral valve prolapse, and sudden cardiac death. Malnutrition and electrolyte abnormalities (especially hypokalemia from purging or laxative abuse) prolong the QT interval on electrocardiogram (EKG), increasing the risk of torsades de pointes (a life-threatening ventricular arrhythmia) and sudden death. An EKG is essential to assess for QTc prolongation, bradycardia, and arrhythmias. Electrolytes (potassium, magnesium, phosphorus) must be monitored closely, particularly during refeeding, when refeeding syndrome (rapid shifts in electrolytes, hypophosphatemia, cardiac failure) can occur. Hospitalization is indicated for severe malnutrition (BMI <15), unstable vital signs, syncope, electrolyte abnormalities, or suicidal ideation. A cardiac stress test is contraindicated in severely malnourished patients due to risk of cardiac complications. Echocardiogram and Holter monitor may be useful in certain cases but are not first-line. Treatment involves medical stabilization, nutritional rehabilitation, psychotherapy (family-based therapy for adolescents, CBT), and psychiatric management. PMHNPs must recognize and manage the medical complications of eating disorders. (References: APA Practice Guideline for Eating Disorders, 2023; Mehler & Brown, 2015, NEJM; Society for Adolescent Health and Medicine Position Paper, 2015)"
  },
  {
    "id": "183",
    "recall": "PATIENT FATIGUE WEIGHT GAIN COLD INTOLERANCE CONSTIPATION",
    "domain": "Medical Conditions and Psychiatry",
    "question": "A 42-year-old female presents with complaints of persistent fatigue, unintentional weight gain of 15 pounds over 3 months, cold intolerance, constipation, and dry skin. She also reports feeling depressed. Which laboratory test should the PMHNP order first?",
    "options": [
      "Total T3 level",
      "Thyroid-stimulating hormone (TSH) level",
      "Prolactin level",
      "Morning cortisol level"
    ],
    "correctAnswer": 1,
    "rationale": "The patient's symptoms (fatigue, weight gain, cold intolerance, constipation, dry skin, depression) are classic for hypothyroidism. Thyroid-stimulating hormone (TSH) is the most sensitive initial screening test for thyroid dysfunction. In primary hypothyroidism (thyroid gland failure), TSH is elevated because the pituitary compensates for low thyroid hormone by increasing TSH secretion. Free T4 is typically low or low-normal. Secondary hypothyroidism (pituitary or hypothalamic dysfunction) presents with low TSH and low T4, but this is rare. Hypothyroidism is a common medical cause of depressive symptoms, and untreated hypothyroidism can mimic or exacerbate major depression. Conversely, lithium and some other psychiatric medications can cause hypothyroidism. If TSH is abnormal, follow-up testing includes free T4, thyroid peroxidase antibodies (TPO, for autoimmune thyroiditis/Hashimoto's), and possibly thyroid ultrasound. Treatment is levothyroxine (synthetic T4) replacement. Total T3 is less sensitive and not typically used for initial screening. Prolactin elevation causes galactorrhea, amenorrhea, and sexual dysfunction. Cortisol abnormalities (Cushing's or Addison's disease) present differently. PMHNPs must screen for thyroid dysfunction in patients with depression and somatic symptoms, as treating the underlying medical condition may resolve psychiatric symptoms. (References: Garber et al., 2012, Endocrine Practice AACE/ATA Guidelines; Samuels, 2014, American Family Physician; Stahl's Essential Psychopharmacology)"
  },
  {
    "id": "184",
    "recall": "HYPOTHYROIDISM LAB PATTERN",
    "domain": "Pathophysiology and Laboratory Interpretation",
    "question": "A PMHNP reviews laboratory results for a patient suspected of having hypothyroidism. Which pattern is most consistent with primary hypothyroidism?",
    "options": [
      "Low TSH, low free T4",
      "Elevated TSH, low free T4",
      "Elevated free T4, normal TSH",
      "Normal TSH, low total T3"
    ],
    "correctAnswer": 1,
    "rationale": "Primary hypothyroidism occurs when the thyroid gland itself fails to produce adequate thyroid hormone (T4 and T3), most commonly due to autoimmune thyroiditis (Hashimoto's disease), iodine deficiency, thyroidectomy, or radioactive iodine treatment. The characteristic laboratory pattern is: elevated TSH (often >10 mIU/L) and low free T4. The pituitary gland responds to low circulating thyroid hormone by increasing TSH secretion in an attempt to stimulate the thyroid. Secondary hypothyroidism (pituitary dysfunction) presents with low TSH and low T4, but this is rare. Subclinical hypothyroidism shows elevated TSH with normal free T4 and may or may not require treatment depending on TSH level and symptoms. Elevated free T4 with normal or low TSH suggests hyperthyroidism or thyrotoxicosis. Normal TSH with low T3 is not typical of primary hypothyroidism, as TSH would be elevated. Understanding thyroid physiology and lab interpretation is critical for PMHNPs, as thyroid disorders commonly present with psychiatric symptoms. (References: Garber et al., 2012, AACE/ATA Guidelines; Chaker et al., 2017, Lancet Review; Bauer et al., 2008, Journal of Neuroendocrinology)"
  },
  {
    "id": "185",
    "recall": "10-YEAR-OLD DIFFICULTY SUSTAINING ATTENTION EASILY DISTRACTED INTERRUPTS OTHERS",
    "domain": "Assessment and Diagnosis",
    "question": "A 10-year-old child is brought to the clinic by parents who report that the child has difficulty sustaining attention in school, is easily distracted, frequently loses homework, and interrupts others during conversations. The teacher confirms these behaviors occur daily in the classroom. According to DSM-5-TR, how long must these symptoms have been present to meet criteria for ADHD?",
    "options": [
      "1 month",
      "3 months",
      "6 months",
      "1 year"
    ],
    "correctAnswer": 2,
    "rationale": "DSM-5-TR diagnostic criteria for Attention-Deficit/Hyperactivity Disorder (ADHD) require that symptoms (inattention and/or hyperactivity-impulsivity) be present for at least 6 months, be inconsistent with developmental level, and occur in two or more settings (e.g., home, school, work). Additionally, several symptoms must have been present before age 12, and there must be clear evidence of functional impairment. ADHD has three presentations: predominantly inattentive, predominantly hyperactive-impulsive, and combined. Inattentive symptoms include difficulty sustaining attention, easily distracted, forgetfulness, losing items, not following through on tasks. Hyperactive-impulsive symptoms include fidgeting, inability to stay seated, excessive talking, interrupting, difficulty waiting turn. Comprehensive evaluation includes clinical interview, rating scales (Vanderbilt, Conners), school reports, and ruling out other conditions (learning disabilities, anxiety, trauma). First-line treatment includes behavioral interventions and stimulant medications (methylphenidate, amphetamines). Non-stimulants (atomoxetine, guanfacine, clonidine) are alternatives. PMHNPs should use evidence-based assessment and treatment approaches and provide psychoeducation to families. (References: DSM-5-TR; AAP Clinical Practice Guideline for ADHD, 2019; Wolraich et al., 2019, Pediatrics)"
  },
  {
    "id": "186",
    "recall": "CHILD ARGUES REFUSES RULES ANNOYS OTHERS",
    "domain": "Assessment and Diagnosis",
    "question": "An 8-year-old child is brought to the clinic by frustrated parents. The child frequently argues with adults, refuses to comply with rules, and deliberately annoys siblings and classmates. However, the child does not destroy property, harm animals, or violate others' rights. What is the most likely diagnosis?",
    "options": [
      "Conduct disorder",
      "Oppositional defiant disorder (ODD)",
      "Intermittent explosive disorder",
      "Attention-deficit/hyperactivity disorder (ADHD)"
    ],
    "correctAnswer": 1,
    "rationale": "Oppositional Defiant Disorder (ODD) is characterized by a pattern of angry/irritable mood, argumentative/defiant behavior, and vindictiveness lasting at least 6 months, occurring with at least one individual who is not a sibling. Symptoms include: losing temper, easily annoyed, angry/resentful, arguing with authority figures, actively defying rules, deliberately annoying others, blaming others for mistakes, and being spiteful/vindictive. Critically, ODD does NOT involve serious violations of others' rights, aggression toward people/animals, or destruction of property—those indicate Conduct Disorder. ODD typically emerges in preschool or early school years and is more common in males before puberty. Risk factors include inconsistent discipline, harsh parenting, parental psychopathology, and ADHD (which often co-occurs). Treatment includes parent management training (PMT), such as Parent-Child Interaction Therapy (PCIT), and individual therapy (CBT, problem-solving skills training). Conduct disorder involves more severe antisocial behaviors (aggression, theft, destruction, rule violations). Intermittent explosive disorder involves impulsive aggressive outbursts disproportionate to provocation. ADHD involves inattention/hyperactivity but not the oppositional behaviors described. PMHNPs should assess family dynamics, provide parent training, and screen for comorbid ADHD, anxiety, or mood disorders. (References: DSM-5-TR; APA Practice Parameters for ODD; Burke et al., 2014, JAACAP)"
  },
  {
    "id": "187",
    "recall": "12-YEAR-OLD SUDDEN ANGER EPISODES HITTING KICKING THROWING OBJECTS",
    "domain": "Assessment and Diagnosis",
    "question": "A 12-year-old boy frequently has sudden episodes of intense anger lasting 10-20 minutes, during which he hits, kicks, or throws objects. The outbursts are impulsive, not premeditated, and are grossly out of proportion to the trigger (e.g., being asked to do homework). Between episodes, he feels remorseful. What is the most likely diagnosis?",
    "options": [
      "Conduct disorder",
      "Intermittent explosive disorder (IED)",
      "Oppositional defiant disorder",
      "Attention-deficit/hyperactivity disorder (ADHD)"
    ],
    "correctAnswer": 1,
    "rationale": "Intermittent Explosive Disorder (IED) is characterized by recurrent behavioral outbursts reflecting a failure to control aggressive impulses, manifested by verbal aggression or physical aggression toward property, animals, or people. Key features per DSM-5-TR: (1) outbursts are impulsive and/or anger-based, not premeditated; (2) grossly out of proportion to the provocation or stressor; (3) cause marked distress, impairment, or legal/financial consequences. Criteria require either frequent verbal/physical outbursts (twice weekly for 3 months) or three physical aggression episodes within 12 months. IED onset is typically in late childhood/adolescence. The individual often feels remorse after outbursts. Pathophysiology involves impaired serotonergic function and prefrontal cortex regulation of the amygdala. Treatment includes cognitive-behavioral therapy (CBT, particularly anger management/coping skills), SSRIs (fluoxetine, sertraline), and mood stabilizers (e.g., divalproex). Conduct disorder involves a broader pattern of violating others' rights and social norms (aggression, theft, deceitfulness, serious rule violations) without the impulsive, remorseful pattern of IED. ODD involves defiant/oppositional behavior but not the aggressive outbursts seen in IED. ADHD may involve impulsivity but not the explosive aggression characteristic of IED. PMHNPs should assess for trauma, family violence, and comorbid ADHD or mood disorders. (References: DSM-5-TR; Coccaro, 2012, Journal of Clinical Psychiatry; Fava et al., 2016, CNS Spectrums)"
  },
  {
    "id": "188",
    "recall": "PATIENT INCREASED ACTIVITY DECREASED SLEEP IMPULSIVE BEHAVIORS 5 DAYS",
    "domain": "Assessment and Diagnosis",
    "question": "A 30-year-old patient presents with 5 days of elevated mood, increased goal-directed activity, decreased need for sleep (sleeping only 3 hours per night without fatigue), and impulsive behaviors such as excessive spending. The patient continues to function at work and has not required hospitalization. What is the most likely diagnosis?",
    "options": [
      "Hypomanic episode (Bipolar II disorder)",
      "Generalized anxiety disorder",
      "Cyclothymic disorder",
      "Schizoaffective disorder, bipolar type"
    ],
    "correctAnswer": 0,
    "rationale": "A hypomanic episode, as defined by DSM-5-TR, involves a distinct period of abnormally elevated, expansive, or irritable mood and increased energy/activity lasting at least 4 consecutive days, present most of the day, nearly every day. The episode must include at least three symptoms (four if mood is only irritable): inflated self-esteem, decreased need for sleep, talkativeness, flight of ideas, distractibility, increased goal-directed activity, and excessive involvement in risky activities. Critically, hypomania does NOT cause marked impairment in functioning or require hospitalization, and there are no psychotic features—these would indicate a manic episode. Hypomania, in the presence of at least one major depressive episode, qualifies for a diagnosis of Bipolar II Disorder. Bipolar I requires at least one full manic episode (7+ days or hospitalization). The 5-day duration in this case falls within the hypomania timeframe (4+ days) but does not meet the 7-day threshold for mania, and functional impairment is absent. Generalized anxiety disorder involves excessive worry, not mood elevation. Cyclothymic disorder requires at least 2 years of hypomanic and depressive symptoms not meeting full criteria for episodes. Schizoaffective disorder requires mood episodes concurrent with psychotic symptoms. Treatment for Bipolar II includes mood stabilizers (lithium, lamotrigine) and careful use of antidepressants (risk of mood switching). (References: DSM-5-TR; Yatham et al., 2018, CANMAT Guidelines; APA Practice Guideline for Bipolar Disorder)"
  },
  {
    "id": "189",
    "recall": "PATIENT AVOIDS LOCATION OF PAST CAR ACCIDENT",
    "domain": "Assessment and Diagnosis",
    "question": "A 28-year-old patient was involved in a serious car accident 4 months ago. Since then, the patient refuses to drive, avoids the intersection where the accident occurred, and changes routes to avoid seeing the location. This behavior is best classified as which PTSD symptom cluster?",
    "options": [
      "Intrusive symptoms (re-experiencing)",
      "Avoidance of trauma-related stimuli",
      "Hyperarousal and reactivity",
      "Negative alterations in mood and cognition"
    ],
    "correctAnswer": 1,
    "rationale": "DSM-5-TR diagnostic criteria for Post-Traumatic Stress Disorder (PTSD) include four symptom clusters: (1) Intrusion/re-experiencing (flashbacks, nightmares, intrusive memories, distress/reactivity to reminders), (2) Avoidance of trauma-related stimuli (efforts to avoid thoughts, feelings, or external reminders associated with the trauma—at least 1 avoidance symptom required), (3) Negative alterations in cognition and mood (inability to recall aspects of trauma, negative beliefs, blame, persistent negative emotions, diminished interest, detachment, inability to experience positive emotions), (4) Alterations in arousal and reactivity (hypervigilance, exaggerated startle, irritability, reckless behavior, sleep/concentration disturbances). The patient's refusal to drive and active avoidance of the accident location clearly represent avoidance behaviors. PTSD requires exposure to trauma (actual or threatened death, serious injury, or sexual violence), symptoms from all four clusters, duration >1 month, functional impairment, and symptoms not attributable to substances/medical conditions. Evidence-based treatments include trauma-focused CBT, prolonged exposure (PE), cognitive processing therapy (CPT), and EMDR. SSRIs (sertraline, paroxetine) and SNRIs (venlafaxine) are first-line pharmacotherapy. PMHNPs should use trauma-informed approaches and avoid retraumatization. (References: DSM-5-TR; VA/DoD PTSD Clinical Practice Guideline, 2017; APA PTSD Practice Guideline, 2017)"
  },
  {
    "id": "190",
    "recall": "SYSTEM DYSREGULATION PERSISTENT ANXIETY",
    "domain": "Neurobiology and Pathophysiology",
    "question": "A PMHNP student is studying the neurobiology of anxiety disorders. Dysregulation of which neurobiological system is most associated with persistent anxiety disorders?",
    "options": [
      "Somatic nervous system",
      "Limbic system (amygdala, hippocampus, cingulate cortex)",
      "Endocrine pancreas",
      "Parietal association cortex"
    ],
    "correctAnswer": 1,
    "rationale": "The limbic system, particularly the amygdala, hippocampus, and cingulate cortex, plays a central role in the neurobiology of anxiety disorders. The amygdala is the fear center, processing threat-related stimuli and triggering the fight-or-flight response. In anxiety disorders, the amygdala is hyperactive and hypersensitive to perceived threats. The hippocampus is involved in contextual memory and fear conditioning; dysfunction contributes to generalized anxiety and PTSD. The anterior cingulate cortex regulates emotional responses and error detection; overactivity is implicated in obsessive-compulsive disorder and generalized anxiety. The prefrontal cortex (particularly the ventromedial and dorsolateral regions) normally exerts top-down inhibitory control over the amygdala; reduced prefrontal regulation results in unchecked anxiety and fear responses. Neurotransmitter systems involved include GABA (inhibitory, reduced in anxiety), serotonin (SSRIs increase serotonin to reduce anxiety), norepinephrine (hyperactive in anxiety), and glutamate. The hypothalamic-pituitary-adrenal (HPA) axis is also dysregulated, with chronic cortisol elevation. The somatic nervous system controls voluntary movement. The endocrine pancreas regulates glucose via insulin. The parietal association cortex processes sensory integration and spatial awareness. PMHNPs should understand the neurobiological basis of anxiety to guide pharmacological and psychotherapeutic interventions. (References: Davis & Whalen, 2001, Molecular Psychiatry; Shin & Liberzon, 2010, Neuropsychopharmacology; Chand et al., 2022, StatPearls Anxiety)"
  },
  {
    "id": "191",
    "recall": "SECOND HIGHEST HOMICIDAL BEHAVIOR RISK AFTER SUBSTANCE USE",
    "domain": "Risk Assessment and Violence",
    "question": "A PMHNP attending a risk assessment training learns that substance use disorders confer the highest risk for violent and homicidal behavior. Which psychiatric condition is associated with the second highest risk?",
    "options": [
      "Post-traumatic stress disorder (PTSD)",
      "Schizophrenia and other psychotic disorders",
      "Attention-deficit/hyperactivity disorder (ADHD)",
      "Major depressive disorder"
    ],
    "correctAnswer": 1,
    "rationale": "Research consistently shows that substance use disorders are the strongest predictor of violent and homicidal behavior. Schizophrenia and other psychotic disorders are associated with the second highest risk, particularly when active psychotic symptoms are present, such as paranoid delusions (e.g., persecutory beliefs leading to perceived self-defense) or command hallucinations instructing violence. However, it is critical to note that the vast majority of individuals with schizophrenia are not violent; violence risk is significantly elevated primarily when psychosis is untreated, comorbid with substance use, or when there is a history of violence or trauma. Other risk factors for violence include: history of violent behavior, impulsivity, antisocial personality disorder, command hallucinations, lack of insight, medication nonadherence, and social stressors. PTSD is associated with irritability and aggression but not primarily homicidal behavior. ADHD involves impulsivity but not typically violence. Major depression is more associated with suicide risk than homicide, though homicide-suicide can occur in rare cases. Violence risk assessment should include the HCR-20 (Historical-Clinical-Risk Management tool), evaluation of acute risk factors, and safety planning. PMHNPs must conduct thorough risk assessments, ensure appropriate treatment, and balance patient autonomy with public safety. (References: Fazel et al., 2009, PLoS Medicine Meta-Analysis; Swanson et al., 2006, Archives of General Psychiatry; APA Resource Document on Risk Assessment, 2016)"
  },
  {
    "id": "192",
    "recall": "CHRONIC ANXIETY REDUCED INHIBITORY CONTROL",
    "domain": "Neurobiology and Pathophysiology",
    "question": "Chronic anxiety disorders are associated with reduced inhibitory control over fear and anxiety responses. Which brain region is primarily responsible for this top-down inhibition and is often underactive in anxiety disorders?",
    "options": [
      "Occipital cortex",
      "Prefrontal cortex (particularly ventromedial and dorsolateral regions)",
      "Cerebellum",
      "Brainstem"
    ],
    "correctAnswer": 1,
    "rationale": "The prefrontal cortex (PFC), particularly the ventromedial prefrontal cortex (vmPFC) and dorsolateral prefrontal cortex (dlPFC), exerts top-down inhibitory control over the amygdala and other limbic structures involved in fear and anxiety. The vmPFC is involved in fear extinction (learning that a previously threatening stimulus is no longer dangerous) and emotional regulation. In anxiety disorders, the PFC often shows reduced activation and impaired connectivity with the amygdala, resulting in insufficient downregulation of fear responses. Functional imaging studies consistently show amygdala hyperactivity and PFC hypoactivity in patients with generalized anxiety disorder, panic disorder, social anxiety disorder, and PTSD. Cognitive-behavioral therapy (CBT) has been shown to increase PFC activation and improve emotional regulation. The dlPFC is also involved in cognitive control and working memory. The occipital cortex processes vision. The cerebellum coordinates motor activity and balance. The brainstem controls autonomic functions. Understanding the neural circuits of anxiety helps PMHNPs appreciate the mechanisms of both psychotherapy (strengthening prefrontal control through cognitive restructuring) and pharmacotherapy (SSRIs enhance serotonin to modulate amygdala activity). (References: Etkin & Wager, 2007, American Journal of Psychiatry Meta-Analysis; Bishop, 2007, Trends in Cognitive Sciences; Shin & Liberzon, 2010, Neuropsychopharmacology)"
  },
  {
    "id": "193",
    "recall": "NATIVE AMERICAN BELIEFS MENTAL HEALTH INTERPRETATION",
    "domain": "Cultural Competence and Diversity",
    "question": "A PMHNP is providing care to a Native American patient. Which cultural belief may influence how this patient interprets mental health symptoms?",
    "options": [
      "Mental illness is viewed solely as personal weakness and moral failure",
      "Illness may reflect an imbalance or disharmony with nature, the community, or the spiritual world",
      "Spiritual experiences should always be interpreted as psychotic symptoms",
      "Direct eye contact is mandatory to demonstrate respect"
    ],
    "correctAnswer": 1,
    "rationale": "Many Native American traditions view health and wellness holistically, emphasizing harmony and balance among physical, mental, emotional, spiritual, and community dimensions. Illness, including mental health symptoms, may be understood as reflecting disharmony or imbalance with nature, the community, ancestors, or the spiritual world. Healing practices often involve traditional ceremonies, talking circles, sweat lodges, connection to the land, and involvement of elders or traditional healers. Spiritual experiences are valued and should not be automatically pathologized; PMHNPs must differentiate culturally normative spiritual practices from psychotic symptoms. Stigma around mental illness may be high in some Native communities due to historical trauma, forced assimilation, and mistrust of Western medicine resulting from colonization and abuse (e.g., forced removal to boarding schools). Native Americans experience disproportionately high rates of PTSD, substance use, and suicide, often related to historical and intergenerational trauma. Culturally responsive care involves respect for traditional healing, collaboration with tribal healers when appropriate, trauma-informed approaches, and recognition of the impact of historical trauma. Direct eye contact norms vary across tribes; some view prolonged eye contact as disrespectful. PMHNPs should ask about cultural beliefs, avoid assumptions, and provide culturally humble, individualized care. (References: Gone & Trimble, 2012, Counseling Psychologist; Brave Heart et al., 2011, American Psychologist Historical Trauma; SAMHSA Native American Cultural Competence Resources)"
  },
  {
    "id": "194",
    "recall": "HISPANIC PATIENT FAMILY INVOLVED TREATMENT DECISIONS",
    "domain": "Cultural Competence and Diversity",
    "question": "A 50-year-old Hispanic patient states, 'My family must be involved in all treatment decisions. I cannot make this choice alone.' What cultural value does this statement most likely represent?",
    "options": [
      "Acculturation",
      "Familismo (familism)",
      "Cultural assimilation",
      "Cognitive rigidity"
    ],
    "correctAnswer": 1,
    "rationale": "Familismo (familism) is a core cultural value in many Latino/Hispanic cultures, emphasizing strong family loyalty, interdependence, mutual support, obligation, and collective decision-making. Extended family members (grandparents, aunts, uncles, cousins) often play significant roles in major life decisions, including healthcare. Decisions are made collectively rather than individually, and family harmony and cohesion are prioritized. Respecting familismo in clinical practice means involving family members in treatment planning (with patient consent), understanding family dynamics, and recognizing that the patient's sense of self may be deeply connected to family identity. Other important cultural values in Latino cultures include respeto (respect for authority and elders), personalismo (preference for warm, personal relationships), and marianismo/machismo (gender role expectations). Language barriers, immigration-related stress, and acculturation conflicts may also impact mental health. Acculturation refers to the process of adapting to a new culture. Cultural assimilation is the adoption of the dominant culture's values and behaviors. Cognitive rigidity is inflexibility in thinking. PMHNPs should use culturally adapted interventions, offer interpretation services, and demonstrate cultural humility. Hispanic/Latino populations are at increased risk for depression, anxiety, and PTSD, often related to immigration stress, discrimination, and socioeconomic factors. (References: Falicov, 2014, Family Process; Comas-Díaz, 2006, Professional Psychology; SAMHSA Latino/Hispanic Behavioral Health Resources; Santiago-Rivera et al., 2002, Counseling Latinos)"
  },
  {
    "id": "195",
    "recall": "PATIENT HOMICIDAL IDEATION BURN GROUP HOME",
    "domain": "Risk Assessment and Crisis Intervention",
    "question": "A 32-year-old patient with paranoid delusions believes that staff at his group home are poisoning his food. He states, 'I'm thinking about burning the place down to stop them.' What must the PMHNP assess first?",
    "options": [
      "The patient's level of insight into his illness",
      "The degree and content of paranoid beliefs",
      "Access to means (gasoline, matches), specific plan, and intent to act",
      "The patient's general coping skills and stress tolerance"
    ],
    "correctAnswer": 2,
    "rationale": "Homicidal ideation requires immediate and thorough lethality assessment to determine imminent risk to others. The PMHNP must assess: (1) Intent—does the patient intend to act on the thoughts? (2) Plan—is there a specific, detailed plan? (3) Means—does the patient have access to materials (gasoline, matches, weapons)? (4) Capacity—is the patient capable of carrying out the plan? (5) Protective factors—are there reasons the patient would not act (fear of consequences, relationships, values)? In this case, the patient has expressed a specific method (arson), target (group home), and apparent motivation (paranoid delusions). The statement 'I'm thinking about burning the place down' suggests premeditation. Immediate actions include ensuring safety (do not leave patient alone), psychiatric hospitalization (likely involuntary if patient refuses), removing access to means, notifying potential victims (Tarasoff duty to warn/protect), contacting law enforcement if necessary, and initiating or adjusting antipsychotic treatment for psychosis. While assessing insight, paranoia, and coping skills is important, the priority is determining imminent risk. PMHNPs have both ethical and legal duties to protect identifiable third parties from serious harm. Documentation must be thorough. (References: APA Resource Document on Psychiatric Violence Risk Assessment, 2016; Tarasoff v. Regents of University of California, 1976; Simon & Tardiff, 2008, Textbook of Violence Assessment and Management)"
  },
  {
    "id": "196",
    "recall": "PATIENT OVERLY DETAILED RESPONSES EVENTUALLY ANSWERS",
    "domain": "Mental Status Examination",
    "question": "During a mental status examination, a patient provides overly detailed, tangential responses filled with unnecessary information but eventually arrives at the answer to the question. What thought process does this describe?",
    "options": [
      "Tangential thinking",
      "Circumstantial thinking",
      "Flight of ideas",
      "Thought blocking"
    ],
    "correctAnswer": 1,
    "rationale": "Circumstantial thinking (circumstantiality) is a thought process characterized by excessive, unnecessary detail and digressions, but the patient eventually returns to the point and answers the question. It is often seen in anxiety, obsessive-compulsive traits, and some personality disorders, and may reflect difficulty filtering relevant from irrelevant information. Tangential thinking involves diverging from the topic and never returning to the original point or answering the question; responses go off on tangents. Flight of ideas is rapid, continuous speech with abrupt topic changes connected by loose associations, rhyming, or wordplay, typical of manic episodes. Thought blocking is an abrupt interruption in the flow of thought, with the patient suddenly stopping mid-sentence and unable to recall what they were saying, often seen in schizophrenia. Other thought process abnormalities include: loosening of associations (illogical connections between ideas), perseveration (repetitive, stuck responses), echolalia (repeating others' words), and neologisms (made-up words). The mental status exam (MSE) systematically assesses appearance, behavior, speech, mood, affect, thought process, thought content, perception, cognition, insight, and judgment. Accurate MSE documentation is essential for diagnosis and treatment planning. PMHNPs must distinguish between different thought process abnormalities to inform differential diagnosis. (References: Trzepacz & Baker, 1993, The Psychiatric Mental Status Examination; Robinson, 2001, Psychiatry MSE; DSM-5-TR)"
  },
  {
    "id": "197",
    "recall": "TRENDELENBURG SIGN CLINICAL PROBLEM",
    "domain": "Physical Examination and Neurological Assessment",
    "question": "During a neurological examination, a patient demonstrates a positive Trendelenburg sign. What clinical problem does this indicate?",
    "options": [
      "Cerebellar gait disturbance and ataxia",
      "Weakness of the hip abductor muscles (gluteus medius/minimus)",
      "Weakness of the quadriceps muscles",
      "Foot drop due to peroneal nerve injury"
    ],
    "correctAnswer": 1,
    "rationale": "The Trendelenburg sign is a physical examination finding indicating weakness of the hip abductor muscles, primarily the gluteus medius and gluteus minimus, which are innervated by the superior gluteal nerve (L4-S1). During the test, the patient stands on one leg; a positive sign occurs when the pelvis drops on the opposite (non-weight-bearing) side instead of remaining level or elevating. This creates a characteristic waddling gait (Trendelenburg gait). Causes include superior gluteal nerve injury, L5 radiculopathy, hip pathology (osteoarthritis, fracture), muscular dystrophy, and developmental dysplasia of the hip. Cerebellar gait disturbance presents as wide-based, unsteady ataxic gait. Quadriceps weakness (L3-L4 nerve roots, femoral nerve) causes difficulty rising from a chair or climbing stairs and knee buckling. Foot drop (inability to dorsiflex the foot) results from common peroneal nerve injury or L5 radiculopathy, causing a steppage gait. PMHNPs conducting comprehensive assessments should recognize common neurological and musculoskeletal signs, as gait abnormalities may indicate underlying neurological, orthopedic, or systemic conditions requiring further evaluation and referral. (References: Hardcastle & Nade, 1985, Journal of Bone and Joint Surgery; Youdas et al., 2007, Physical Therapy; Magee, 2014, Orthopedic Physical Assessment)"
  },
  {
    "id": "198",
    "recall": "ASIAN PATIENT ENERGY FLOW TAI CHI BREATHING EXERCISES",
    "domain": "Cultural Competence and Integrative Care",
    "question": "A patient of Asian background explains that to maintain emotional balance, they must restore 'energy flow' or 'Qi' through practices such as Tai Chi, acupuncture, and breathing exercises. What is the PMHNP's best response?",
    "options": [
      "Explain that these practices have no scientific or medical benefit",
      "Encourage the patient to discontinue these rituals and rely solely on Western treatments",
      "Acknowledge these practices as culturally meaningful and explore how to integrate them into the treatment plan",
      "Replace these practices exclusively with Western mindfulness meditation"
    ],
    "correctAnswer": 2,
    "rationale": "Many Asian cultures, particularly Chinese, Korean, Vietnamese, and Japanese, understand health through the lens of Traditional Chinese Medicine (TCM) and related systems, which emphasize the balance of vital energy ('Qi' or 'Chi') flowing through meridians in the body. Illness results from blocked or imbalanced Qi, and restoration involves practices such as acupuncture, herbal medicine, Tai Chi, Qigong, and dietary modifications. These practices are deeply rooted in cultural and philosophical traditions (Taoism, Confucianism) and provide meaning, community, and holistic wellness. Evidence supports the benefits of Tai Chi and Qigong for reducing anxiety, depression, and stress, improving balance and physical functioning, and enhancing overall well-being. Acupuncture has demonstrated efficacy for certain conditions (chronic pain, nausea). Culturally competent care involves respecting and integrating patients' cultural health beliefs and practices, provided they are safe and do not interfere with evidence-based treatments. Dismissing or discouraging culturally important practices damages the therapeutic alliance and disrespects the patient's worldview. The PMHNP should explore the patient's beliefs, validate their importance, and collaborate on an integrative treatment plan combining Western and traditional approaches. Other cultural considerations include family involvement in decisions, stigma around mental illness, somatization of distress, and preferences for indirect communication. (References: Jorm et al., 2005, Medical Journal of Australia; Wang et al., 2013, BMC Complementary Medicine Tai Chi Meta-Analysis; Sue & Sue, 2016, Counseling the Culturally Diverse; SAMHSA Cultural Competence Resources)"
  },
  {
    "id": "199",
    "recall": "PTSD HYPERAROUSAL CLUSTER",
    "domain": "Assessment and Diagnosis",
    "question": "A 40-year-old military veteran with PTSD describes being constantly 'on edge,' easily startled by loud noises, irritable and quick to anger, unable to sleep more than 3-4 hours per night, and having difficulty concentrating. Which PTSD symptom cluster do these symptoms represent?",
    "options": [
      "Intrusion symptoms (re-experiencing)",
      "Avoidance symptoms",
      "Alterations in arousal and reactivity (hyperarousal)",
      "Negative alterations in mood and cognition"
    ],
    "correctAnswer": 2,
    "rationale": "DSM-5-TR PTSD Criterion E describes 'Alterations in arousal and reactivity associated with the traumatic event(s),' commonly referred to as hyperarousal symptoms. These include (at least 2 required): (1) irritable behavior and angry outbursts (with little or no provocation), (2) reckless or self-destructive behavior, (3) hypervigilance (constantly scanning for danger), (4) exaggerated startle response, (5) problems with concentration, (6) sleep disturbance. The veteran's symptoms clearly fit this cluster: hypervigilance ('on edge'), exaggerated startle (easily startled), irritability/anger, insomnia, and concentration difficulty. These symptoms reflect chronic activation of the sympathetic nervous system (fight-or-flight response) and dysregulation of the hypothalamic-pituitary-adrenal (HPA) axis. Intrusion symptoms include flashbacks, nightmares, and intrusive memories. Avoidance involves efforts to avoid trauma-related thoughts, feelings, or external reminders. Negative alterations in mood and cognition include inability to recall aspects of trauma, negative beliefs, persistent negative emotions, detachment, and inability to feel positive emotions. Treatment for PTSD hyperarousal symptoms includes trauma-focused psychotherapy (CPT, PE, EMDR), SSRIs/SNRIs, and adjunctive medications such as prazosin (for nightmares) or clonidine/guanfacine (for hyperarousal). Mind-body interventions (yoga, mindfulness) may also help. (References: DSM-5-TR; VA/DoD PTSD Clinical Practice Guideline, 2017; Raskind et al., 2018, NEJM Prazosin Trial)"
  },
  {
    "id": "200",
    "recall": "PTSD INTRUSION CLUSTER",
    "domain": "Assessment and Diagnosis",
    "question": "A 38-year-old woman who survived a sexual assault 8 months ago describes recurrent, vivid flashbacks of the event, nightmares several times per week, and intense distress when she sees places or people that remind her of the assault. Which PTSD symptom cluster do these symptoms represent?",
    "options": [
      "Intrusion symptoms (re-experiencing)",
      "Avoidance symptoms",
      "Alterations in arousal and reactivity (hyperarousal)",
      "Negative alterations in cognition and mood"
    ],
    "correctAnswer": 0,
    "rationale": "DSM-5-TR PTSD Criterion B describes 'Intrusion symptoms associated with the traumatic event(s),' also called re-experiencing symptoms. At least one of the following is required: (1) recurrent, involuntary, intrusive distressing memories of the trauma, (2) recurrent distressing dreams (nightmares) related to the trauma, (3) dissociative reactions (flashbacks) in which the individual feels or acts as if the trauma is recurring, (4) intense or prolonged psychological distress when exposed to internal or external cues that resemble the trauma, (5) marked physiological reactions (heart racing, sweating) to trauma reminders. The patient's symptoms clearly fit this cluster: flashbacks (dissociative re-experiencing), nightmares, and intense distress to reminders. These intrusion symptoms are among the most distressing and characteristic features of PTSD, reflecting failure of the brain to properly process and integrate the traumatic memory. Neurobiologically, intrusion symptoms involve dysregulated fear conditioning, hyperactive amygdala, and impaired prefrontal cortex inhibition. Avoidance involves efforts to avoid trauma-related thoughts, feelings, or external reminders. Hyperarousal includes hypervigilance, startle, irritability, insomnia, and concentration problems. Negative alterations in mood/cognition include inability to recall trauma details, negative beliefs, blame, persistent negative emotions, detachment, and anhedonia. Evidence-based treatments targeting intrusion symptoms include prolonged exposure therapy (PE), which involves repeated, controlled confrontation with trauma memories to reduce distress, and EMDR (Eye Movement Desensitization and Reprocessing). SSRIs (sertraline, paroxetine) are first-line pharmacotherapy. (References: DSM-5-TR; VA/DoD PTSD Guideline, 2017; Foa et al., 2007, JAMA Prolonged Exposure RCT)"
  }
];

const all = JSON.parse(fs.readFileSync('questions.json', 'utf8'));

enhanced.forEach(eq => {
  const index = parseInt(eq.id) - 1;
  all[index] = eq;
});

fs.writeFileSync('questions.json', JSON.stringify(all, null, 2));
console.log('✅ Applied enhanced questions 151-200 to questions.json');
