import fs from 'fs';

const enhanced = [
  {
    "id": "101",
    "recall": "NEW PROVIDER MANY ERRORS",
    "domain": "Professional Practice & Leadership",
    "question": "A newly hired PMHNP in an outpatient psychiatric clinic identifies numerous documentation errors in patient charts, including missing consent forms, incomplete medication reconciliation, and unsigned orders. What is the PMHNP's first step in addressing this quality concern?",
    "options": [
      "Implement mandatory teaching sessions for all staff immediately",
      "Assess and evaluate the scope, patterns, and root causes of the errors",
      "Report the staff members to the clinic director immediately",
      "Initiate disciplinary action against responsible staff members"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is to assess and evaluate the scope, patterns, and root causes of the errors. Quality improvement follows the Plan-Do-Study-Act (PDSA) cycle, which begins with thorough assessment before implementing interventions. This approach identifies whether errors are systemic (inadequate processes, training deficits, EMR issues) or individual (knowledge gaps, performance issues). The Joint Commission (TJC) emphasizes root cause analysis prior to corrective action. Mandatory teaching (option A) may be appropriate after assessment but is premature without understanding the underlying causes. Immediately reporting staff (option C) or initiating discipline (option D) is punitive and contradicts Just Culture principles, which differentiate between human error, at-risk behavior, and reckless conduct. Assessment allows for targeted, evidence-based interventions aligned with continuous quality improvement."
  },
  {
    "id": "102",
    "recall": "RETROSPECTIVE AUDIT",
    "domain": "Professional Practice & Leadership",
    "question": "A PMHNP is conducting a quality improvement project to evaluate adherence to evidence-based depression treatment guidelines. The PMHNP plans to use a retrospective audit methodology. Which activity accurately describes this approach?",
    "options": [
      "Reviewing current patient charts while treatment is ongoing",
      "Reviewing discharged patient charts and comparing documentation against established criteria",
      "Conducting structured interviews with current staff members",
      "Distributing satisfaction surveys to active patients"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is reviewing discharged patient charts and comparing documentation against established criteria. Retrospective audits are conducted after patient discharge or treatment completion, allowing objective evaluation of documentation quality, adherence to standards, and outcomes without influencing ongoing care. This method compares actual practice against benchmarks (clinical guidelines, regulatory standards, organizational policies). Reviewing current charts (option A) represents concurrent audit/real-time monitoring. Staff interviews (option C) are qualitative methods for assessing culture or processes but do not constitute chart audits. Patient surveys (option D) measure satisfaction, not documentation quality. Retrospective audits are essential for identifying gaps between intended and actual practice, informing targeted quality improvement initiatives."
  },
  {
    "id": "103",
    "recall": "INTERPROFESSIONAL COLLABORATION",
    "domain": "Professional Practice & Leadership",
    "question": "A 34-year-old patient with bipolar I disorder requires coordination between psychiatry, primary care, endocrinology (for metabolic monitoring), and case management. To ensure effective interprofessional coordination, what should the PMHNP do?",
    "options": [
      "Ask the clinic manager to delegate coordination responsibilities to support staff",
      "Be actively involved and collaborate directly with all team members",
      "Avoid direct involvement to prevent role confusion among providers",
      "Assign the coordination task to the most senior nurse on the unit"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is to be actively involved and collaborate directly with all team members. Interprofessional collaboration requires direct engagement, shared decision-making, and active communication among providers. The PMHNP, as prescriber and care coordinator, must participate in team discussions, ensure information sharing, and integrate recommendations across disciplines. Evidence shows that direct provider collaboration improves medication adherence, reduces adverse events, and enhances patient outcomes. Delegating to managers or support staff (option A) removes clinical expertise from coordination. Avoiding involvement (option C) fragments care and increases risk of medical errors, drug interactions, and treatment conflicts. Assigning to another nurse (option D) abdicates professional responsibility. ANCC and AACN standards emphasize PMHNP leadership in coordinating comprehensive, integrated care across settings and disciplines."
  },
  {
    "id": "104",
    "recall": "ANOREXIA PATIENT DIET PLAN",
    "domain": "Professional Practice & Leadership",
    "question": "A 19-year-old female patient with anorexia nervosa (BMI 16.2) requires a comprehensive nutrition rehabilitation plan. What is the most appropriate approach for the PMHNP to ensure optimal care?",
    "options": [
      "Delegate nutrition planning entirely to the registered dietitian without further involvement",
      "Collaborate with an interdisciplinary team including dietitian, therapist, and medical provider",
      "Allow the patient full control over creating her own nutrition goals",
      "Ask the patient's family to independently create nutritional goals"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is to collaborate with an interdisciplinary team including dietitian, therapist, and medical provider. Eating disorders require integrated, multidisciplinary treatment addressing medical, nutritional, and psychological components. The PMHNP manages psychiatric medications (anxiety, depression, obsessive thoughts), monitors cardiac/metabolic status, and coordinates care, while the dietitian addresses nutritional rehabilitation, the therapist provides CBT or FBT, and the medical provider monitors refeeding complications. APA Practice Guidelines emphasize collaborative care for eating disorders. Complete delegation to the dietitian (option A) neglects psychiatric and medical oversight needed for comorbidities and refeeding syndrome risk. Patient-controlled goals (option C) are inappropriate given anosognosia and distorted body image in anorexia. Family-created goals (option D) lack clinical expertise and may reinforce pathology. Integrated team-based care significantly improves recovery rates and reduces relapse."
  },
  {
    "id": "105",
    "recall": "BP 155/99 NO SYMPTOMS",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "During a routine medication follow-up visit, a 52-year-old male patient on quetiapine 400 mg daily for bipolar disorder has a blood pressure reading of 155/99 mmHg. He reports no headache, chest pain, or visual changes. What is the most appropriate action for the PMHNP?",
    "options": [
      "Recheck the blood pressure in 2 weeks at the next scheduled visit",
      "Take no action as the patient is asymptomatic",
      "Notify the patient's primary care provider or collaborating physician for evaluation",
      "Send the patient to the emergency department immediately"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is to notify the patient's primary care provider or collaborating physician for evaluation. This reading represents Stage 2 hypertension (≥140/90 mmHg per AHA guidelines), which requires medical evaluation even when asymptomatic. Antipsychotics, particularly quetiapine, increase metabolic syndrome risk including hypertension. PMHNPs must recognize medical complications and collaborate appropriately within scope of practice. While the PMHNP can monitor blood pressure trends, initiating antihypertensive therapy typically requires medical provider consultation, particularly when evaluating for secondary causes, end-organ damage, or medication-induced effects. Delaying assessment for 2 weeks (option A) or taking no action (option B) allows sustained hypertension, increasing cardiovascular risk. Emergency referral (option D) is inappropriate for asymptomatic Stage 2 hypertension; hypertensive urgency (>180/120) or emergency (with end-organ damage) would require urgent/emergent care. Appropriate interprofessional collaboration ensures comprehensive medical-psychiatric management."
  },
  {
    "id": "106",
    "recall": "COLLABORATE WITH OB",
    "domain": "Professional Practice & Leadership",
    "question": "A PMHNP working in a community mental health center wants to expand perinatal mental health services to improve access for pregnant and postpartum women with depression and anxiety. What is the most effective strategy to achieve this goal?",
    "options": [
      "Wait passively for referrals from obstetric providers in the community",
      "Collaborate directly with obstetric practices to integrate mental health screening and services",
      "Send informational brochures to OB offices without further engagement",
      "Avoid collaboration to maintain independent practice boundaries"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is to collaborate directly with obstetric practices to integrate mental health screening and services. Integrated care models, where mental health screening and treatment are embedded within obstetric settings, significantly improve identification and treatment of perinatal mood and anxiety disorders. SAMHSA and ACOG recommend universal perinatal depression screening and warm handoffs to mental health providers. Collaborative care increases engagement, reduces stigma, and improves maternal-infant outcomes. Passive waiting for referrals (option A) misses many affected women, as only 15-20% of those with perinatal depression receive treatment. Sending brochures alone (option C) is insufficient without relationship-building, care coordination protocols, and integrated workflows. Avoiding collaboration (option D) perpetuates fragmented care and reduces access. Effective models include co-location, telepsychiatry partnerships, and collaborative care management, all requiring proactive PMHNP engagement with obstetric teams."
  },
  {
    "id": "107",
    "recall": "OUD DISCHARGE FAX LABS",
    "domain": "Professional Practice & Leadership",
    "question": "A 28-year-old patient with opioid use disorder was discharged yesterday to a residential rehabilitation facility. Laboratory results (hepatitis C antibody, LFTs) ordered before discharge have just returned. What should the PMHNP do with these results?",
    "options": [
      "Hand the results to the patient at the next outpatient appointment",
      "Discard the results as the patient is no longer under direct care",
      "Fax the results to the rehabilitation facility with appropriate patient consent",
      "Wait until the patient returns for follow-up to review them"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is to fax the results to the rehabilitation facility with appropriate patient consent. Continuity of care requires timely communication of clinically relevant information to receiving providers, particularly laboratory results that may affect treatment decisions (hepatitis C status influences monitoring protocols; abnormal LFTs may contraindicate certain medications). HIPAA permits disclosure for treatment purposes when the patient has authorized information sharing via a signed release or consent to treatment at the receiving facility. Rehabilitation facilities need complete medical information to provide safe, appropriate care. Waiting for the patient to retrieve results (option A) or delaying until follow-up (option D) creates dangerous gaps in information and delays necessary interventions. Discarding results (option B) is inappropriate; they remain part of the medical record and have ongoing clinical relevance. Best practice includes direct provider-to-provider communication with documentation of information transfer."
  },
  {
    "id": "108",
    "recall": "SAFETY FIRST",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "A 35-year-old patient presents to the PMHNP's office in acute distress after a recent relationship breakup. When determining what intervention to implement FIRST in this crisis situation, what is the PMHNP's priority?",
    "options": [
      "Provide psychoeducation about relationship loss and grief",
      "Teach therapeutic relaxation techniques",
      "Conduct a comprehensive safety assessment",
      "Refer to outpatient psychotherapy"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is to conduct a comprehensive safety assessment. In any crisis presentation, safety assessment always takes priority before other interventions. This includes evaluating suicide risk (ideation, plan, means, intent, prior attempts), homicide risk (thoughts of harming ex-partner, access to weapons), medical stability, and risk of harm from others. Relationship breakups are significant suicide risk factors, particularly in individuals with borderline personality traits, depression, or prior self-harm. The PMHNP must assess current mental status, substance use, social support, and protective factors. Only after establishing safety can education (option A), coping skills (option B), or therapy referrals (option C) be implemented. Crisis intervention models (Roberts' Seven-Stage Model) prioritize safety as the foundation for all subsequent interventions. Failure to assess safety may result in adverse outcomes including suicide attempts, violence, or medical decompensation. Documentation of thorough safety assessment is both a clinical and medicolegal imperative."
  },
  {
    "id": "109",
    "recall": "ANTIDEPRESSANT OVERDOSE WRIST CUT",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "A 42-year-old patient is brought to the emergency department after overdosing on sertraline and sustaining deep lacerations to both wrists. What is the PMHNP's first action?",
    "options": [
      "Begin a detailed psychiatric interview to assess mental status",
      "Explore underlying reasons for the suicide attempt",
      "Ensure airway, breathing, circulation are stable and control active bleeding",
      "Call security to prevent elopement"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is to ensure airway, breathing, circulation (ABCs) are stable and control active bleeding. Medical stabilization always precedes psychiatric evaluation in combined medical-psychiatric emergencies. SSRI overdose can cause QTc prolongation, seizures, and serotonin syndrome, requiring cardiac monitoring and toxicology assessment. Active bleeding from wrist lacerations may cause hypovolemic shock requiring pressure, sutures, or surgical intervention. The PMHNP must coordinate with emergency medicine to ensure hemodynamic stability, prevent infection, assess tendon/nerve damage, and manage toxicity (activated charcoal if within 1 hour, supportive care, potential ICU admission). Only after medical stabilization should psychiatric interview (option A) or exploration of attempt (option B) occur. Security (option D) may be appropriate for safety but is secondary to life-threatening medical issues. This scenario illustrates the PMHNP's role in integrated emergency settings requiring both medical and psychiatric expertise with appropriate prioritization."
  },
  {
    "id": "110",
    "recall": "15 YEAR OLD RAPED",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "A 15-year-old female presents to the clinic with her mother and reports being raped last night. What is the PMHNP's first action?",
    "options": [
      "Interview the mother alone to obtain collateral history",
      "Interview the mother and daughter together for efficiency",
      "Interview the patient privately in a safe, supportive environment",
      "Ask the mother to provide details of the assault"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is to interview the patient privately in a safe, supportive environment. Trauma-informed care for adolescent sexual assault requires respecting autonomy, ensuring confidentiality (within legal limits), and allowing the victim to control the disclosure process. Private interviews enable honest discussion of assault details, contraception, STI exposure, and pregnancy risk without parental presence, which may inhibit disclosure particularly if there are family dynamics concerns. Adolescents have confidentiality rights for sensitive services in most states. The PMHNP must assess immediate safety, preserve forensic evidence (avoid bathing, changing clothes; immediate SANE exam referral), provide emergency contraception and STI prophylaxis, and initiate mandatory reporting to child protective services and law enforcement. CDC guidelines emphasize trauma-informed, adolescent-centered approaches. Interviewing the mother alone (option A) or with the patient (option B) violates the patient's privacy and autonomy. Having the mother provide details (option D) is inappropriate as the adolescent is the primary historian."
  },
  {
    "id": "111",
    "recall": "INTERVIEW IN PRIVATE BUT ACCESSIBLE",
    "domain": "Professional Practice & Leadership",
    "question": "A PMHNP is preparing to interview a 38-year-old male patient with a history of assaultive behavior and current agitation. Where should the interview be conducted to ensure both privacy and safety?",
    "options": [
      "In a locked room with no windows to prevent distraction",
      "In a fully isolated area away from all staff",
      "In a private room located near staff with a clear, unobstructed exit path",
      "In a group setting with other patients present"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is to conduct the interview in a private room located near staff with a clear, unobstructed exit path. Safety protocols for potentially violent patients balance privacy (therapeutic rapport, confidentiality) with safety (proximity to assistance, environmental control). Best practices include: positioning near the door with unobstructed exit, removing potential weapons (pens, medical equipment), keeping the door open or with window visibility, having panic button access, maintaining appropriate distance, and ensuring staff awareness of the interview. The room should be near nursing stations or security but private enough for confidential discussion. Locked rooms (option A) trap the provider, increasing danger. Complete isolation (option B) delays help if violence occurs. Group settings (option C) violate confidentiality and may escalate agitation. Risk assessment informs precautions: one-on-one versus two-staff interviews, security presence, or emergency team standby for high-risk patients."
  },
  {
    "id": "112",
    "recall": "PATIENT PLANS TO BURN GROUP HOME",
    "domain": "Legal & Ethical Considerations",
    "question": "A 29-year-old male patient with schizophrenia tells the PMHNP during a session that he plans to burn down his group home tomorrow because staff members are 'poisoning him.' What should the PMHNP do?",
    "options": [
      "Explore whether this is a delusional belief and provide reality testing",
      "Have the patient sign a contract for safety",
      "Immediately notify group home staff and law enforcement of the threat",
      "Schedule a follow-up appointment to reassess next week"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is to immediately notify group home staff and law enforcement of the threat. The duty to protect (established in Tarasoff v. Regents of University of California) requires breaking confidentiality when there is an imminent, credible threat to identifiable victims. This scenario involves: specific intent (arson), specific target (group home), and specific timing (tomorrow), constituting an actionable threat regardless of delusional motivation. The PMHNP must warn identifiable victims (staff, residents), notify law enforcement, and consider involuntary hospitalization for imminent danger to others. While exploring delusions (option A) is clinically appropriate, it does not discharge the duty to protect. Safety contracts (option B) are ineffective for psychotic patients and do not substitute for protective action. Delaying to next week (option D) allows potential harm. Legal and ethical obligations supersede confidentiality when serious harm is foreseeable and preventable. Documentation must include threat details, actions taken, and notifications made."
  },
  {
    "id": "113",
    "recall": "3 YEAR OLD TOUCHES BREASTS MASTURBATES",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "A mother brings her 3-year-old daughter to the clinic reporting that the child frequently masturbates and touches women's breasts. The child shows no distress, behavioral changes, or other concerning symptoms. How should the PMHNP assess this behavior?",
    "options": [
      "Probable sexual abuse requiring immediate CPS report",
      "Definitive indicator of trauma requiring specialized assessment",
      "Age-appropriate exploration and self-soothing behavior",
      "Early sign of conduct disorder"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is age-appropriate exploration and self-soothing behavior. Children ages 2-5 years commonly engage in body exploration, genital touching, and curiosity about anatomical differences as part of normal psychosexual development. Masturbation is a common self-soothing behavior at this age. Breast touching reflects curiosity and may be associated with nursing memory. Concerning sexual behaviors requiring abuse assessment include: excessive or compulsive sexual behavior, age-inappropriate sexual knowledge, sexualized interaction with others, painful or injurious acts, or accompanying behavioral regression, anxiety, or nightmares. The key indicators in this case are absence of distress and no other red flags. The PMHNP should provide anticipatory guidance about normal development, recommend gentle redirection to private settings, and educate about body safety. Immediate CPS reporting (option A) or trauma assessment (option B) would be premature without additional concerning indicators. Conduct disorder (option D) is not diagnosed before age 5 and involves aggression and rule violation, not normal exploration."
  },
  {
    "id": "114",
    "recall": "12 YEAR OLD ISOLATE FAILING SCHOOL",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "A 12-year-old patient presents with social withdrawal, declining academic performance, and feelings of inadequacy about schoolwork and peer relationships. According to Erikson's psychosocial development theory, which developmental stage is this child navigating?",
    "options": [
      "Autonomy vs. Shame and Doubt",
      "Industry vs. Inferiority",
      "Identity vs. Role Confusion",
      "Initiative vs. Guilt"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is Industry vs. Inferiority (ages 6-12 years). During this stage, children develop competence through academic achievement, peer relationships, and mastery of skills. Success leads to industry (confidence, competence); failure leads to inferiority (feelings of inadequacy, low self-worth). The patient's academic struggles and social withdrawal suggest unsuccessful navigation of this stage, manifesting as inferiority feelings. This developmental failure increases risk for depression, anxiety, and poor self-esteem. Interventions should address academic support (tutoring, IEP evaluation), social skills development, and competence-building activities. Autonomy vs. Shame (option A) occurs ages 1-3 years (toilet training, independence). Identity vs. Role Confusion (option C) occurs ages 12-18 years (adolescence, identity formation), which this patient is just entering. Initiative vs. Guilt (option D) occurs ages 3-6 years (purposeful play, leadership). Understanding developmental stages guides age-appropriate assessment and intervention."
  },
  {
    "id": "115",
    "recall": "CN FOR MASTICATION",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "During a neurological examination, the PMHNP assesses the patient's ability to chew. Which cranial nerve is primarily responsible for the motor function of mastication?",
    "options": [
      "CN III (Oculomotor)",
      "CN V (Trigeminal)",
      "CN VII (Facial)",
      "CN IX (Glossopharyngeal)"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is CN V (Trigeminal). The trigeminal nerve has motor fibers that innervate the muscles of mastication (masseter, temporalis, pterygoids) and sensory fibers providing sensation to the face, oral cavity, and anterior two-thirds of the tongue. Assessment includes palpating masseter contraction while clenching teeth, testing jaw strength against resistance, and evaluating for jaw deviation (indicating weakness). Trigeminal dysfunction may result from stroke, trauma, tumors, or multiple sclerosis. CN III (option A) controls eye movement and pupil constriction. CN VII (option C) controls facial expression (smile, frown, eye closure) but not chewing. CN IX (option D) controls stylopharyngeus muscle (swallowing) and provides taste to posterior tongue. Understanding cranial nerve functions is essential for neurological assessment, localizing lesions, and identifying medication side effects (e.g., antipsychotic-induced extrapyramidal symptoms affecting facial and oral muscles)."
  },
  {
    "id": "116",
    "recall": "CN FOR PUFFING CHEEKS",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "During a mental status examination, the PMHNP asks the patient to puff out his cheeks. Which cranial nerve is being assessed with this maneuver?",
    "options": [
      "CN V (Trigeminal)",
      "CN VII (Facial)",
      "CN IX (Glossopharyngeal)",
      "CN XII (Hypoglossal)"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is CN VII (Facial nerve). The facial nerve innervates muscles of facial expression including the buccinator muscle responsible for cheek puffing. Assessment includes: smiling (zygomaticus), frowning (corrugator), raising eyebrows (frontalis), closing eyes tightly (orbicularis oculi), and puffing cheeks (buccinator). CN VII palsy causes facial asymmetry, inability to close the eye on affected side (Bell's palsy), and difficulty with facial expressions. Distinguishing upper versus lower motor neuron lesions: upper motor neuron (stroke) spares forehead; lower motor neuron (Bell's palsy) affects entire half of face. CN V (option A) controls mastication and facial sensation. CN IX (option C) controls swallowing and taste. CN XII (option D) controls tongue movement. PMHNPs must differentiate neurological findings from medication side effects (dystonia, tardive dyskinesia) affecting facial muscles."
  },
  {
    "id": "117",
    "recall": "SCALES",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "A 45-year-old patient in the emergency department completes several standardized assessments with the following results: HAM-D = 28, PHQ-9 = 22, COWS = 13, GAD-7 = 3. How should the PMHNP interpret these findings?",
    "options": [
      "Mild depression, mild opioid withdrawal, severe anxiety",
      "Severe depression, moderate opioid withdrawal, minimal anxiety",
      "Minimal depression, severe opioid withdrawal, severe anxiety",
      "Moderate depression, moderate anxiety, no withdrawal"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is severe depression, moderate opioid withdrawal, minimal anxiety. HAM-D (Hamilton Depression Rating Scale): 0-7 normal, 8-13 mild, 14-18 moderate, 19-22 severe, ≥23 very severe; score 28 = very severe depression. PHQ-9 (Patient Health Questionnaire): 0-4 minimal, 5-9 mild, 10-14 moderate, 15-19 moderately severe, ≥20 severe; score 22 = severe depression. COWS (Clinical Opiate Withdrawal Scale): 5-12 mild, 13-24 moderate, 25-36 moderately severe, >36 severe; score 13 = moderate withdrawal. GAD-7 (Generalized Anxiety Disorder scale): 0-4 minimal, 5-9 mild, 10-14 moderate, ≥15 severe; score 3 = minimal anxiety. This patient requires: (1) suicide risk assessment given severe depression, (2) buprenorphine or methadone for opioid withdrawal, (3) medical monitoring, (4) antidepressant initiation with safety planning. The low anxiety despite severe depression and withdrawal is notable and may indicate blunted affect or stoic presentation."
  },
  {
    "id": "118",
    "recall": "11 YEAR OLD SMOKING",
    "domain": "Health Promotion & Disease Prevention",
    "question": "An 11-year-old patient admits to recently experimenting with cigarettes with friends after school. What is the most appropriate PMHNP intervention?",
    "options": [
      "Reassure parents that experimentation has minimal long-term health effects",
      "Provide developmentally appropriate education on health risks and peer resistance skills",
      "Refer immediately to inpatient substance abuse treatment",
      "Instruct parents to implement strict punishment"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is to provide developmentally appropriate education on health risks and peer resistance skills. Early adolescent substance experimentation requires brief intervention focused on education, skill-building, and monitoring rather than punitive or intensive approaches. Evidence shows that motivational interviewing and health education are more effective than punishment for preventing progression from experimentation to regular use. Key interventions include: discussing health consequences (addiction, lung disease, cancer), teaching refusal skills, exploring peer pressure dynamics, assessing other risk behaviors, involving parents collaboratively, and scheduling follow-up. Minimizing concerns (option A) ignores that early smoking initiation (<13 years) significantly increases addiction risk. Inpatient treatment (option C) is excessive for experimentation without use disorder. Punishment (option D) may reduce parent-child communication and drive secretive behavior. The PMHNP should assess for underlying issues (ADHD, depression, conduct problems) that increase substance use risk."
  },
  {
    "id": "119",
    "recall": "REGLAN DECREASES ABSORPTION",
    "domain": "Pharmacology & Prescribing",
    "question": "A 32-year-old patient with schizophrenia on oral risperidone reports that his antipsychotic 'isn't working anymore' since starting metoclopramide (Reglan) for gastroparesis 3 weeks ago. What is the most likely explanation?",
    "options": [
      "Metoclopramide increases dopamine levels, opposing antipsychotic effects",
      "Metoclopramide accelerates gastric emptying, reducing oral absorption time and bioavailability",
      "Metoclopramide blocks hepatic metabolism of risperidone",
      "Metoclopramide causes serotonin blockade, reducing antipsychotic efficacy"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is that metoclopramide accelerates gastric emptying, reducing oral absorption time and bioavailability. Metoclopramide is a prokinetic agent that increases GI motility and speeds gastric emptying, thereby reducing the time available for drug dissolution and absorption in the stomach and upper small intestine. This particularly affects medications requiring prolonged gastric contact for optimal absorption. The reduced absorption decreases serum levels of risperidone, leading to reduced efficacy and potential symptom recurrence. Management options include: switching to long-acting injectable antipsychotic (bypasses GI absorption), increasing oral dose with monitoring, or changing gastroparesis treatment. Metoclopramide does not increase dopamine (option A); it is a dopamine antagonist, which actually increases risk of additive extrapyramidal side effects with antipsychotics. It does not significantly affect hepatic metabolism (option C) or cause serotonin blockade (option D). FDA labeling highlights this drug-drug interaction concern."
  },
  {
    "id": "120",
    "recall": "REGLAN EPS",
    "domain": "Pharmacology & Prescribing",
    "question": "A 28-year-old patient has been prescribed metoclopramide (Reglan) for nausea. The PMHNP should educate the patient about the risk of which acute adverse effect?",
    "options": [
      "Hyperprolactinemia only",
      "Extrapyramidal symptoms including acute dystonia and akathisia",
      "Significant weight loss",
      "Hypersomnia and sedation"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is extrapyramidal symptoms (EPS) including acute dystonia and akathisia. Metoclopramide is a dopamine D2 receptor antagonist that crosses the blood-brain barrier, blocking dopamine in the nigrostriatal pathway and causing EPS similar to antipsychotics. Acute effects include dystonia (muscle spasms, torticollis, oculogyric crisis), akathisia (restlessness), and parkinsonism (tremor, rigidity, bradykinesia). Chronic use (>3 months) increases risk of tardive dyskinesia, which may be irreversible. The FDA issued a black box warning limiting metoclopramide use to ≤12 weeks. Risk factors include: higher doses, prolonged use, younger age (dystonia), older age (TD), and female gender. Treatment of acute EPS includes diphenhydramine or benztropine. While metoclopramide does cause hyperprolactinemia (option A) leading to galactorrhea and amenorrhea, EPS is the most concerning acute risk. It typically causes weight gain, not loss (option C), and stimulation rather than sedation (option D)."
  },
  {
    "id": "121",
    "recall": "JUSTICE",
    "domain": "Legal & Ethical Considerations",
    "question": "A PMHNP is working in a community clinic that serves both insured and uninsured patients. When allocating limited appointment slots and resources, which ethical principle guides fair and equitable distribution of care?",
    "options": [
      "Autonomy",
      "Beneficence",
      "Justice",
      "Fidelity"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is Justice. Justice, one of the four core bioethical principles (Beauchamp and Childress), requires fairness, equity, and impartial treatment in distributing healthcare resources and services. It mandates that similar cases be treated similarly regardless of ability to pay, race, ethnicity, gender, or social status. In resource allocation, justice requires balancing competing needs, prioritizing based on clinical urgency and benefit rather than socioeconomic factors, and ensuring access for vulnerable populations. The Belmont Report emphasizes justice in research and clinical care. Autonomy (option A) refers to respect for patient self-determination and decision-making capacity. Beneficence (option B) is the obligation to act in the patient's best interest and maximize benefit. Fidelity (option D) involves maintaining trust, keeping promises, and honoring commitments. A justice-based approach ensures uninsured patients receive equitable access to appointments, medications, and services, rather than being systematically disadvantaged."
  },
  {
    "id": "122",
    "recall": "AMYGDALA",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "A 38-year-old patient with nicotine use disorder reports intense cravings triggered by seeing cigarette advertisements and smelling smoke. Which brain structure is most strongly associated with these emotional triggers and cue-induced relapse?",
    "options": [
      "Hippocampus",
      "Amygdala",
      "Cerebellum",
      "Pons"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is the amygdala. The amygdala is central to emotional processing, fear conditioning, and addiction cue reactivity. It forms strong associations between environmental cues (cigarette smell, visual triggers) and the rewarding effects of nicotine, creating conditioned responses that drive cravings and relapse. Neuroimaging studies show amygdala activation when substance users view drug-related cues. The amygdala communicates with the nucleus accumbens (reward center) and prefrontal cortex (decision-making), explaining why cue exposure can override rational intentions to quit. Treatment implications include cue exposure therapy to extinguish conditioned responses and mindfulness-based relapse prevention to manage craving reactions. The hippocampus (option A) stores contextual memories but is less involved in immediate emotional reactivity. The cerebellum (option C) coordinates movement and motor learning. The pons (option D) regulates basic functions like breathing and sleep. Understanding neurobiology guides targeted interventions for substance use disorders."
  },
  {
    "id": "123",
    "recall": "TOURETTE NEUROTRANSMITTER",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "A 10-year-old boy presents with multiple motor tics (eye blinking, facial grimacing) and vocal tics (throat clearing, grunting) present for 18 months. Tourette syndrome is most strongly linked to dysregulation of which neurotransmitter system?",
    "options": [
      "GABA",
      "Dopamine",
      "Glutamate",
      "Serotonin"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is dopamine. Tourette syndrome involves excessive dopaminergic activity in the basal ganglia, particularly the striatum (caudate, putamen), which regulates motor control. Hyperactivity of dopamine pathways leads to involuntary movements (motor tics) and vocalizations (phonic tics). Evidence supporting dopamine dysregulation includes: (1) dopamine D2 receptor antagonists (haloperidol, pimozide, aripiprazole) effectively reduce tics, (2) dopamine agonists worsen tics, (3) neuroimaging shows altered dopamine transporter density. First-line treatments target dopamine: alpha-2 agonists (guanfacine, clonidine) modulate dopamine release; antipsychotics block D2 receptors. GABA (option A) and glutamate (option C) may play modulatory roles but are not primary. Serotonin (option D) is more relevant for comorbid OCD, present in 50% of Tourette patients. Comprehensive treatment includes behavioral therapy (Comprehensive Behavioral Intervention for Tics/CBIT), education, and comorbidity management (ADHD, OCD, anxiety)."
  },
  {
    "id": "124",
    "recall": "ANXIETY LIMBIC SYSTEM",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "A 26-year-old patient with PTSD experiences intense anxiety when visiting locations similar to where his trauma occurred. Which brain structure plays a major role in this anxiety response through memory consolidation and contextual fear processing?",
    "options": [
      "Thalamus",
      "Hippocampus",
      "Medulla",
      "Basal ganglia"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is the hippocampus. The hippocampus is critical for forming and storing contextual memories, including fear-related memories that underlie PTSD. It encodes the environmental context surrounding traumatic events (location, time, sensory details), enabling the brain to recognize similar situations and trigger anxiety responses. In PTSD, the hippocampus shows reduced volume and altered functioning, contributing to overgeneralization of fear (safe contexts trigger anxiety) and intrusive memories. The hippocampus works with the amygdala (processes immediate fear/threat) and prefrontal cortex (regulates fear responses). Impaired hippocampal-prefrontal connectivity prevents extinction of fear conditioning, maintaining PTSD symptoms. Treatments targeting this neurocircuitry include prolonged exposure therapy (extinction learning) and EMDR (memory reconsolidation). The thalamus (option A) is a sensory relay. The medulla (option C) controls autonomic functions. The basal ganglia (option D) regulate movement. Understanding the neurobiology of fear and memory guides trauma-focused interventions."
  },
  {
    "id": "125",
    "recall": "LEWY BODY DEMENTIA",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "A 72-year-old male patient presents with progressive cognitive decline, fluctuating alertness, shuffling gait, and detailed visual hallucinations of people in his home. Which characteristic symptom is most suggestive of Lewy body dementia?",
    "options": [
      "Hypersexuality and disinhibition",
      "Visual hallucinations with parkinsonism",
      "Isolated word-finding difficulty",
      "Enhanced executive function"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is visual hallucinations with parkinsonism. Lewy body dementia (LBD) is characterized by the core clinical features: (1) fluctuating cognition with variations in attention and alertness, (2) recurrent, detailed visual hallucinations (often people or animals), (3) parkinsonism (rigidity, bradykinesia, shuffling gait), and (4) REM sleep behavior disorder. LBD results from alpha-synuclein deposits (Lewy bodies) in cortical and subcortical regions. DSM-5-TR distinguishes LBD from Parkinson's disease dementia based on timing: LBD has cognitive symptoms before or within 1 year of motor symptoms. Critical prescribing consideration: LBD patients have extreme neuroleptic sensitivity; antipsychotics can cause severe worsening, rigidity, or neuroleptic malignant syndrome. Management includes cholinesterase inhibitors (rivastigmine, donepezil) for cognition and hallucinations, carbidopa/levodopa for parkinsonism (cautiously, may worsen hallucinations), and melatonin for RBD. Hypersexuality/disinhibition (option A) suggests frontotemporal dementia. Isolated word-finding (option C) is non-specific. Executive function declines (option D), not enhances."
  },
  {
    "id": "126",
    "recall": "HOMICIDAL IDEATION RISK",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "The PMHNP is assessing homicidal risk across different patient populations. Which condition carries the highest statistical risk for homicidal or violent behavior?",
    "options": [
      "Borderline personality disorder",
      "Major depressive disorder",
      "Substance use disorder with active intoxication",
      "Generalized anxiety disorder"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is substance use disorder with active intoxication. Research consistently identifies substance intoxication, particularly alcohol and stimulants (methamphetamine, cocaine), as the number one risk factor for violence and homicide. Intoxication impairs judgment, lowers inhibitions, increases impulsivity, and may cause paranoia or aggression. The second highest risk is schizophrenia with command hallucinations or persecutory delusions, especially when co-occurring with substance use. Other significant risk factors include: prior violence history, antisocial personality disorder, traumatic brain injury, and access to weapons. Borderline personality disorder (option A) involves emotional dysregulation and self-harm but lower rates of directed violence toward others. Major depression (option B) increases suicide risk more than homicide risk, though homicidal ideation may occur in severe depression with psychotic features. Generalized anxiety disorder (option D) is not associated with increased violence. Comprehensive violence risk assessment includes: substance use, psychosis, prior violence, access to victims/weapons, impulsivity, and protective factors (social support, treatment engagement)."
  },
  {
    "id": "127",
    "recall": "ANOREXIC BMI 14 ADMIT",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "A 17-year-old female patient with anorexia nervosa presents with a BMI of 14, heart rate of 48 bpm, and blood pressure of 88/56 mmHg. What is the PMHNP's priority action?",
    "options": [
      "Initiate outpatient therapy and nutritional counseling",
      "Refer to weekly nutrition education classes",
      "Arrange immediate admission for medical stabilization",
      "Schedule weekly outpatient psychotherapy"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is to arrange immediate admission for medical stabilization. This patient meets multiple criteria for inpatient hospitalization per APA Practice Guidelines: (1) BMI <15 or rapid weight loss, (2) cardiac instability (bradycardia HR <40-50, hypotension, arrhythmias), (3) electrolyte disturbances, (4) severe malnutrition complications. Anorexia nervosa has the highest mortality rate of any psychiatric disorder (5-20%) due to cardiac complications, refeeding syndrome, and suicide. Inpatient care provides: medical stabilization, cardiac monitoring, careful nutritional rehabilitation to prevent refeeding syndrome (hypophosphatemia, cardiac failure), intensive psychiatric treatment, and interruption of starvation cycle. Refeeding must be gradual with electrolyte monitoring. Outpatient therapy (options A, B, D) is appropriate for medically stable patients with BMI >15-16, stable vital signs, and no acute complications. Inappropriate outpatient management of severe anorexia risks sudden cardiac death from QTc prolongation or electrolyte abnormalities."
  },
  {
    "id": "128",
    "recall": "ASSAULT PATIENT SAFETY",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "A 22-year-old female patient presents to the clinic reporting she was sexually assaulted 6 hours ago. What should the PMHNP do FIRST?",
    "options": [
      "Take a detailed sexual history to understand context",
      "Ensure immediate physical and emotional safety, provide reassurance, and assess for injuries",
      "Begin trauma-focused cognitive behavioral therapy",
      "Ask for a detailed description of the assault for documentation"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is to ensure immediate physical and emotional safety, provide reassurance, and assess for injuries. Trauma-informed care prioritizes safety, stabilization, and support before detailed assessment. Immediate priorities include: (1) assessing physical safety (ongoing threat, need for emergency care), (2) providing emotional support and reassurance of safety, (3) assessing injuries requiring medical attention, (4) preserving forensic evidence (avoid bathing, changing clothes, urinating; immediate SANE exam referral within 72-120 hours), (5) offering emergency contraception (within 120 hours) and STI prophylaxis, (6) crisis counseling, (7) mandatory reporting if indicated. The PMHNP should use trauma-informed language: providing control, avoiding victim-blaming, offering choices, explaining procedures. Taking detailed sexual history (option A) or assault details (option D) can be retraumatizing in acute crisis; forensic interviewers will collect detailed accounts. Trauma-focused CBT (option C) is appropriate weeks later, not in acute crisis. SAMHSA trauma-informed care principles guide acute response: safety, trustworthiness, peer support, collaboration, empowerment, and cultural sensitivity."
  },
  {
    "id": "129",
    "recall": "DEPAKOTE ABDOMINAL PAIN",
    "domain": "Pharmacology & Prescribing",
    "question": "A 35-year-old patient on valproic acid (Depakote) 1500 mg daily for bipolar disorder calls the clinic reporting new onset abdominal pain, nausea, and fatigue for 2 days. Which laboratory test is most important to order immediately?",
    "options": [
      "Pregnancy test (hCG)",
      "Liver function tests (AST, ALT, bilirubin)",
      "Complete blood count",
      "Creatine kinase"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is liver function tests (LFTs). Valproic acid carries a black box warning for fatal hepatotoxicity, particularly within the first 6 months of treatment. Symptoms include abdominal pain, nausea, vomiting, fatigue, anorexia, and jaundice. Risk factors include: age <2 years, polypharmacy, mitochondrial disorders, developmental disabilities, and concurrent aspirin use. This patient's symptom cluster is highly concerning for hepatotoxicity requiring urgent LFT assessment (AST, ALT, bilirubin, PT/INR, ammonia). If LFTs are elevated (>3x upper limit normal), valproic acid must be discontinued immediately and the patient evaluated for acute liver failure. Baseline and periodic LFT monitoring is required. While pregnancy testing (option A) is important for women of childbearing age due to teratogenicity (neural tube defects), it does not explain acute abdominal pain. CBC (option C) monitors thrombocytopenia risk but is less urgent. CK (option D) is relevant for NMS or rhabdomyolysis, not typical valproic acid toxicity. The FDA mandates hepatotoxicity warnings and monitoring protocols."
  },
  {
    "id": "130",
    "recall": "LITHIUM TOXICITY",
    "domain": "Pharmacology & Prescribing",
    "question": "A 48-year-old patient on lithium carbonate 900 mg twice daily has a routine lithium level drawn, which returns at 2.1 mEq/L. The patient is currently asymptomatic. What is the PMHNP's first action?",
    "options": [
      "Reduce the lithium dose by 300 mg and recheck level in 1 week",
      "Restrict fluid intake to concentrate the lithium",
      "Discontinue lithium immediately and assess for toxicity symptoms",
      "Continue current dose and order psychotherapy evaluation"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is to discontinue lithium immediately and assess for toxicity symptoms. Lithium levels >1.5 mEq/L indicate toxicity, regardless of symptoms. Therapeutic range is 0.6-1.2 mEq/L; levels >1.5 mEq/L cause progressive toxicity: mild (1.5-2.0: tremor, nausea, diarrhea), moderate (2.0-2.5: confusion, ataxia, muscle twitching), severe (>2.5: seizures, coma, renal failure, death). At 2.1 mEq/L, this patient requires: (1) immediate lithium discontinuation, (2) aggressive IV hydration to enhance renal clearance, (3) assessment for neurotoxicity (tremor, ataxia, confusion, dysarthria), (4) serum creatinine and electrolytes, (5) ECG, (6) consideration of hemodialysis if level >4.0 mEq/L or severe symptoms. Lithium toxicity can cause permanent neurological damage or death. Simply reducing dose (option A) is inadequate at this level. Restricting fluids (option B) worsens toxicity by reducing renal clearance; fluids should be increased. Continuing lithium (option D) risks severe harm. Causes of toxicity include dehydration, NSAIDs, ACE inhibitors, thiazides, renal impairment, or acute overdose."
  },
  {
    "id": "131",
    "recall": "AGRANULOCYTOSIS",
    "domain": "Pharmacology & Prescribing",
    "question": "A 34-year-old patient on a psychiatric medication presents with painful mouth sores, fever of 101.5°F, and severe fatigue. The PMHNP suspects agranulocytosis. Which medication is the patient most likely taking?",
    "options": [
      "Aripiprazole",
      "Olanzapine",
      "Clozapine",
      "Ziprasidone"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is clozapine. Clozapine carries a black box warning for agranulocytosis (severe neutropenia, absolute neutrophil count <500/mm³), occurring in 1-2% of patients, typically within the first 6 months. Agranulocytosis causes life-threatening infection risk, presenting with fever, sore throat, oral ulcers, malaise, and infections. Due to this risk, clozapine requires mandatory ANC monitoring through the Clozapine REMS program: weekly for 6 months, biweekly for 6 months, then monthly if stable. If ANC <1000/mm³, clozapine must be interrupted; if <500/mm³, permanently discontinued. This patient requires immediate: (1) clozapine discontinuation, (2) CBC with differential, (3) infectious workup, (4) possible hospitalization for neutropenic fever, (5) consideration of growth factors (G-CSF). Other antipsychotics (aripiprazole, olanzapine, ziprasidone—options A, B, D) do not require routine ANC monitoring and carry minimal agranulocytosis risk. Clozapine, despite risks, is the most effective antipsychotic for treatment-resistant schizophrenia, justifying careful monitoring."
  },
  {
    "id": "132",
    "recall": "THOUGHT CONTENT",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "During a mental status examination, the PMHNP documents the patient's suicidal ideation, paranoid beliefs about government surveillance, and auditory hallucinations. These findings should be documented under which MSE category?",
    "options": [
      "Appearance and behavior",
      "Cognition",
      "Thought content",
      "Thought process"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is thought content. Thought content refers to 'what' the patient is thinking—the substance and themes of thoughts. This includes: suicidal ideation, homicidal ideation, delusions (paranoid, grandiose, somatic, referential), obsessions, phobias, preoccupations, and perceptual disturbances (hallucinations). In this case: suicidal ideation (self-harm thoughts), paranoia (persecutory delusion), and hallucinations are all content elements. Thought process (option D) describes 'how' the patient thinks—the form and organization: logical, tangential, circumstantial, loose associations, flight of ideas, thought blocking, perseveration. Appearance and behavior (option A) includes grooming, eye contact, psychomotor activity, and cooperation. Cognition (option B) assesses orientation, attention, memory, and executive function. Understanding MSE categories ensures accurate documentation of psychiatric findings, which guides diagnosis and treatment planning."
  },
  {
    "id": "133",
    "recall": "THOUGHT PROCESS",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "During the interview, the patient begins answering a question about mood but continually drifts to tangentially related topics, never returning to the original question. The patient also provides excessive unnecessary detail before reaching the point. Which MSE domain is being assessed?",
    "options": [
      "Thought content",
      "Thought process",
      "Judgment and insight",
      "Perceptions"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is thought process. Thought process describes the form, flow, and organization of thinking—'how' thoughts are connected and expressed. This patient demonstrates tangentiality (veering off-topic, not returning to the point) and circumstantiality (excessive unnecessary detail before reaching the goal). Other thought process descriptors include: logical/goal-directed (normal), loose associations (ideas shift with minimal connection), flight of ideas (rapid topic changes with some connection, seen in mania), thought blocking (sudden interruption of thought), perseveration (repetition of ideas), and echolalia (repeating others' words). These patterns help differentiate conditions: tangentiality and circumstantiality suggest schizophrenia or cognitive impairment; flight of ideas indicates mania; thought blocking suggests schizophrenia. Thought content (option A) is 'what' is thought (delusions, obsessions, SI/HI). Judgment and insight (option C) assess decision-making and illness awareness. Perceptions (option D) include hallucinations and illusions."
  },
  {
    "id": "134",
    "recall": "CHILD MASTURBATING",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "A 4-year-old child frequently masturbates during naptime at preschool. The teacher reports no distress, aggression, or other concerning behaviors. The child shows normal social development and no trauma indicators. How should the PMHNP assess this behavior?",
    "options": [
      "Definitive sign of sexual abuse requiring CPS report",
      "Normal behavior consistent with Freud's phallic stage of development",
      "Early manifestation of conduct disorder",
      "Oppositional defiant behavior requiring behavioral intervention"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is normal behavior consistent with Freud's phallic stage of development. According to psychosexual development theory, children ages 3-6 years are in the phallic stage, characterized by genital awareness, curiosity about anatomical differences, and self-soothing genital touching. Masturbation is common, normal, and non-pathological when it occurs: privately, without distress, without compulsivity, and without sexualized behavior toward others. The PMHNP should reassure parents/teachers, recommend gentle redirection to private settings, and provide education about normal development and body safety. Concerning sexual behaviors requiring abuse assessment include: age-inappropriate sexual knowledge, sexualized play with others, coercive behaviors, painful/injurious acts, excessive preoccupation, or accompanying behavioral regression, nightmares, or anxiety. This scenario lacks red flags. Sexual abuse (option A) requires additional indicators. Conduct disorder (option C) involves aggression, rule-breaking, and cannot be diagnosed before age 5. ODD (option D) involves defiance toward authority figures, not self-soothing behavior."
  },
  {
    "id": "135",
    "recall": "FORMAL OPERATIONAL STAGE",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "A 14-year-old patient is being assessed for cognitive development. Which task would best demonstrate that the patient has achieved Piaget's formal operational stage?",
    "options": [
      "Sorting geometric shapes by color and size",
      "Engaging in pretend play with dolls representing family members",
      "Understanding that liquid volume remains constant when poured into different shaped containers",
      "Designing a science experiment with hypothesis testing and consideration of multiple variables"
    ],
    "correctAnswer": 3,
    "rationale": "The correct answer is designing a science experiment with hypothesis testing and consideration of multiple variables. The formal operational stage (age 12+ to adulthood) is characterized by abstract thinking, hypothetical reasoning, systematic problem-solving, and metacognition. Adolescents can: think about possibilities beyond concrete reality, test hypotheses systematically, consider multiple variables simultaneously, engage in deductive reasoning, and reflect on their own thinking. This enables scientific reasoning, moral philosophy, and planning for future possibilities. Sorting shapes (option A) represents concrete operational stage (ages 7-11): classification and seriation. Pretend play (option B) indicates preoperational stage (ages 2-7): symbolic thinking and imagination. Understanding conservation (option C) marks concrete operational stage: recognizing that quantity remains constant despite perceptual changes. Failure to achieve formal operations may indicate developmental delays or intellectual disability, affecting treatment planning, psychoeducation approaches, and capacity for insight-oriented therapy."
  },
  {
    "id": "136",
    "recall": "FRONTAL LOBE PERSONALITY",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "A 55-year-old patient presents following a stroke. The family reports the patient has become impulsive, socially inappropriate, and apathetic, markedly different from his previous personality. Damage to which brain region most likely caused these changes?",
    "options": [
      "Occipital lobe",
      "Frontal lobe, particularly prefrontal cortex",
      "Brainstem (medulla and pons)",
      "Parietal lobe"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is frontal lobe, particularly prefrontal cortex. The frontal lobe, especially the prefrontal cortex, is responsible for executive functions: planning, decision-making, impulse control, social judgment, emotional regulation, and personality expression. Damage causes frontal lobe syndrome: disinhibition (impulsivity, social inappropriateness, hypersexuality), apathy (lack of motivation, emotional blunting), poor judgment, perseveration, and personality changes. Classic examples include Phineas Gage (railroad spike through frontal lobe causing personality transformation) and frontotemporal dementia (behavioral variant). The orbitofrontal cortex regulates social behavior; dorsolateral prefrontal cortex controls working memory and planning. Assessment includes executive function testing (Wisconsin Card Sort, Trails B, verbal fluency). Treatment focuses on behavioral management, environmental structure, and caregiver education. Occipital lobe (option A) processes vision. Brainstem (option C) controls vital functions (breathing, heart rate). Parietal lobe (option D) processes sensory information and spatial awareness."
  },
  {
    "id": "137",
    "recall": "CEREBELLUM",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "A 62-year-old patient with chronic alcohol use presents with unsteady gait, difficulty with fine motor coordination, and intention tremor. Damage to which brain structure most likely accounts for these symptoms?",
    "options": [
      "Frontal lobe",
      "Cerebellum",
      "Occipital lobe",
      "Broca's area"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is cerebellum. The cerebellum coordinates voluntary movement, balance, posture, and motor learning. It integrates sensory input with motor commands to produce smooth, coordinated movements. Cerebellar damage causes: ataxia (uncoordinated movement, wide-based gait), dysmetria (overshooting targets), intention tremor (tremor during purposeful movement), dysdiadochokinesia (inability to perform rapid alternating movements), scanning speech (irregular rhythm), and nystagmus. Common causes include chronic alcohol use (cerebellar degeneration), stroke, tumors, multiple sclerosis, and medications (phenytoin toxicity). Chronic alcohol damages Purkinje cells in the cerebellar vermis. Assessment includes finger-to-nose testing, heel-to-shin testing, rapid alternating movements, Romberg test, and gait observation. Treatment addresses underlying cause, physical therapy for compensation, and fall prevention. Frontal lobe damage (option A) causes personality/executive changes. Occipital lobe (option C) affects vision. Broca's area (option D) damage causes expressive aphasia."
  },
  {
    "id": "138",
    "recall": "IV ATIVAN VS IM",
    "domain": "Pharmacology & Prescribing",
    "question": "A 40-year-old patient presents to the emergency department with severe anxiety, tachycardia (HR 130), elevated blood pressure (170/100), and autonomic hyperarousal requiring rapid intervention. Which administration route is most appropriate for immediate stabilization?",
    "options": [
      "Intramuscular (IM) lorazepam",
      "Intravenous (IV) lorazepam",
      "Oral lorazepam",
      "Wait and reassess in 30 minutes"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is intravenous (IV) lorazepam. IV administration provides the fastest onset (1-3 minutes) and allows precise dose titration for rapid stabilization of severe anxiety and autonomic hyperarousal. IV lorazepam is preferred in emergency settings for: severe panic, autonomic storm, catatonia, alcohol withdrawal, or premedication for procedures. The rapid onset quickly terminates panic symptoms and prevents cardiovascular complications (hypertensive emergency, MI). IM lorazepam (option A) has slower onset (15-30 minutes) and less predictable absorption, though faster than oral. Oral lorazepam (option C) has slowest onset (30-60 minutes) and is inappropriate when immediate intervention is needed. Waiting to reassess (option D) risks cardiovascular complications and prolonged distress. After initial IV stabilization, transition to oral or IM maintenance dosing. Cautions include respiratory depression risk (have flumazenil available), hypotension with rapid IV push, and monitoring vital signs. The FDA approves IV lorazepam for acute anxiety and status epilepticus."
  },
  {
    "id": "139",
    "recall": "FIBROMYALGIA MEDICATION",
    "domain": "Pharmacology & Prescribing",
    "question": "A 45-year-old patient presents with chronic widespread pain, fatigue, sleep disturbance, and multiple tender points consistent with fibromyalgia. Which medication class has the strongest evidence for treating fibromyalgia?",
    "options": [
      "Benzodiazepines",
      "Opioid analgesics",
      "Tricyclic antidepressants (amitriptyline) or SNRIs (duloxetine)",
      "Typical antipsychotics"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is tricyclic antidepressants (TCAs) or SNRIs. FDA-approved medications for fibromyalgia include: duloxetine (SNRI), milnacipran (SNRI), and pregabalin (gabapentinoid). TCAs (amitriptyline 10-50 mg) have strong evidence for pain reduction, improved sleep, and fatigue management, though not FDA-approved for fibromyalgia. These medications modulate central pain processing via serotonin-norepinephrine pathways and reduce central sensitization. Duloxetine 60 mg is first-line, targeting both pain and comorbid depression/anxiety. Gabapentinoids (pregabalin, gabapentin) are alternatives. Comprehensive treatment includes: medications, cognitive-behavioral therapy, graded exercise, sleep hygiene, and stress management. Benzodiazepines (option A) lack efficacy for fibromyalgia pain and risk dependence. Opioids (option B) are ineffective for centralized pain syndromes and carry addiction risk; guidelines recommend avoiding opioids in fibromyalgia. Antipsychotics (option D) lack evidence and cause metabolic side effects. Evidence-based prescribing improves outcomes and avoids inappropriate controlled substances."
  },
  {
    "id": "140",
    "recall": "BRIEF SUPPORTIVE THERAPY",
    "domain": "Therapeutic Interventions",
    "question": "A 30-year-old patient presents in acute crisis after losing his job unexpectedly. He reports severe anxiety, insomnia, and difficulty functioning. He has no prior psychiatric history. Which therapeutic approach is most appropriate for immediate intervention?",
    "options": [
      "Long-term psychodynamic psychotherapy exploring childhood experiences",
      "Brief supportive therapy focused on crisis stabilization and coping",
      "Prolonged exposure therapy for trauma processing",
      "Interpersonal psychotherapy for chronic depression"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is brief supportive therapy focused on crisis stabilization and coping. Crisis intervention is time-limited (typically 4-8 sessions), present-focused treatment aimed at: (1) ensuring safety, (2) providing emotional support and validation, (3) assessing precipitants and stressors, (4) mobilizing coping strategies and resources, (5) developing short-term action plans, and (6) restoring pre-crisis functioning. Roberts' Seven-Stage Crisis Intervention Model guides acute response: assess safety, establish rapport, identify problems, explore feelings/provide support, generate alternatives, develop action plan, and follow up. For this patient: address immediate needs (financial resources, unemployment benefits), teach anxiety management techniques, prescribe short-term medication if needed (SSRI for anxiety, trazodone for sleep), and schedule close follow-up. Long-term psychodynamic therapy (option A) is inappropriate for acute crisis and requires stable baseline. Prolonged exposure (option C) treats PTSD, not adjustment stress. IPT (option D) is for chronic depression, not acute crisis. Time-limited, focused intervention matches the acute, situational nature of adjustment disorder."
  },
  {
    "id": "141",
    "recall": "ANTIPSYCHOTIC MONITORING",
    "domain": "Pharmacology & Prescribing",
    "question": "A 28-year-old patient is starting risperidone for schizophrenia. Which monitoring protocol is essential to detect metabolic side effects of atypical antipsychotics?",
    "options": [
      "TSH and vitamin B12 levels quarterly",
      "Lipid panel, fasting glucose or hemoglobin A1C, weight, and BMI at baseline, 3 months, then annually",
      "Creatine kinase and prolactin only",
      "Complete blood count monthly"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is lipid panel, fasting glucose or A1C, weight, and BMI at baseline, 3 months, then annually. Atypical antipsychotics (particularly olanzapine, clozapine, quetiapine, risperidone) cause metabolic syndrome: weight gain, hyperglycemia, dyslipidemia, and diabetes risk. The APA and ADA consensus guidelines mandate metabolic monitoring: (1) baseline: weight, BMI, waist circumference, blood pressure, fasting glucose (or A1C), lipid panel; (2) week 4, 8, 12: weight and BMI; (3) 3 months: fasting glucose, lipids; (4) annually thereafter: comprehensive metabolic panel. Monitor for diabetes symptoms (polyuria, polydipsia, fatigue). Diabetic ketoacidosis (DKA) is a rare but serious risk. Interventions include lifestyle counseling, switching to lower-risk agents (aripiprazole, ziprasidone, lurasidone), adding metformin, or referring to endocrinology. TSH/B12 (option A) are not routine antipsychotic monitoring. CK/prolactin (option C) address EPS and endocrine effects but not metabolic syndrome. CBC (option D) is specific to clozapine monitoring."
  },
  {
    "id": "142",
    "recall": "TRENDELENBURG SIGN",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "During a gait assessment, a 50-year-old patient demonstrates a positive Trendelenburg sign, with the pelvis dropping on one side during walking. What is the most appropriate PMHNP action?",
    "options": [
      "Prescribe a benzodiazepine for anxiety about walking",
      "Reassure the patient that this is a benign, age-related change",
      "Refer to orthopedics or physical therapy for evaluation of hip abductor weakness",
      "Order an urgent head CT for stroke evaluation"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is to refer to orthopedics or physical therapy for evaluation of hip abductor weakness. The Trendelenburg sign indicates gluteus medius weakness or hip abductor dysfunction: when standing on the affected leg, the pelvis drops on the opposite side due to inability of the hip abductors to stabilize the pelvis. This causes a characteristic waddling gait. Causes include: hip pathology (osteoarthritis, avascular necrosis), superior gluteal nerve injury, L5 radiculopathy, muscular dystrophy, or prolonged disuse. Assessment includes single-leg stance test. While PMHNPs conduct gait screening as part of neurological examination (important for detecting medication side effects like parkinsonism), orthopedic or musculoskeletal abnormalities require specialty referral. Benzodiazepines (option A) do not address structural hip problems. This is not benign or age-related (option B); it requires evaluation. Head CT (option D) would be appropriate for acute stroke with upper motor neuron signs, but Trendelenburg suggests peripheral/musculoskeletal pathology. Appropriate recognition and referral demonstrates comprehensive assessment and interprofessional collaboration."
  },
  {
    "id": "143",
    "recall": "CHILD DISCLOSURE",
    "domain": "Legal & Ethical Considerations",
    "question": "A 7-year-old child tells the PMHNP, 'My cousin plays with me in this way,' while making ambiguous hand gestures near genital area. The child appears uncomfortable but does not elaborate. What is the PMHNP's first action?",
    "options": [
      "Ignore the statement unless there is visible physical injury",
      "Bring the cousin into session to explore the interaction",
      "Involve the parent, conduct gentle age-appropriate assessment for possible abuse, and consider mandated reporting",
      "Tell the child to avoid the cousin without further assessment"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is to involve the parent, conduct gentle age-appropriate assessment for possible abuse, and consider mandated reporting. This disclosure suggests possible sexual abuse requiring careful assessment while avoiding leading questions that could contaminate forensic interviews. The PMHNP should: (1) remain calm and supportive, (2) document exact words used, (3) involve the parent/guardian (unless suspected perpetrator), (4) use open-ended questions ('Can you tell me more?'), (5) assess for abuse indicators (nightmares, regression, sexualized behavior, genital injury), (6) ensure child safety, and (7) consider mandatory reporting to child protective services. PMHNPs are mandated reporters required to report reasonable suspicion of abuse, not proof. Ambiguous disclosures with discomfort warrant professional assessment. Ignoring without injury (option A) violates mandatory reporting laws. Confronting the cousin (option B) is inappropriate, potentially dangerous, and may contaminate evidence. Simply advising avoidance (option D) does not address safety or legal obligations. CPS and forensic interviewers conduct specialized assessments using evidence-based protocols."
  },
  {
    "id": "144",
    "recall": "SODOMIZED CHILD",
    "domain": "Legal & Ethical Considerations",
    "question": "An 8-year-old child discloses to the PMHNP that her 15-year-old brother has been sexually abusing her, including sodomy. What is the PMHNP's priority action?",
    "options": [
      "Encourage family mediation to resolve the conflict",
      "Schedule a family therapy session with both children present",
      "Ensure the child is not left alone with the brother and immediately initiate mandated reporting to CPS and law enforcement",
      "Ask the brother to apologize to repair the relationship"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is to ensure the child is not left alone with the brother and immediately initiate mandated reporting to CPS and law enforcement. Child sexual abuse constitutes a medical, legal, and child protection emergency requiring: (1) immediate safety: separate child from perpetrator, ensure supervision, (2) mandatory reporting to CPS within legally required timeframe (typically 24-48 hours, immediately if imminent danger), (3) law enforcement notification for criminal investigation, (4) medical examination for injuries, STIs, and forensic evidence, (5) crisis intervention and support, (6) trauma-informed care avoiding retraumatization. The PMHNP must document exact disclosure words, avoid repeated interviewing (forensic specialists will conduct formal interviews), and coordinate with multidisciplinary teams. Failure to report violates mandatory reporting laws, endangers the child, and may result in criminal/civil liability and license revocation. Family mediation (option A), conjoint sessions (option B), or seeking apology (option D) are completely inappropriate, dangerous, and retraumatizing. This is a criminal matter requiring protective intervention, not family therapy."
  },
  {
    "id": "145",
    "recall": "SET LIMITS",
    "domain": "Therapeutic Interventions",
    "question": "A patient with borderline personality disorder becomes verbally aggressive during a session, raising her voice, using profanity, and making disrespectful comments to the PMHNP. What is the most appropriate therapeutic intervention?",
    "options": [
      "Ignore the behavior to avoid escalating the situation",
      "Respond with anger to match the patient's intensity",
      "Set clear, firm behavioral limits while maintaining a calm, respectful demeanor",
      "Immediately discharge the patient from the practice"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is to set clear, firm behavioral limits while maintaining a calm, respectful demeanor. Limit-setting is an essential therapeutic skill for managing disruptive behavior, particularly in patients with personality disorders, mania, or impulse control problems. Effective limit-setting: (1) states the problematic behavior specifically ('When you raise your voice and use profanity...'), (2) explains why it's problematic ('...it prevents us from working together effectively'), (3) sets clear expectations ('I need you to speak in a normal tone'), (4) states consequences ('If you continue, we'll need to end today's session'), (5) remains calm, non-punitive, and respectful. This maintains therapeutic boundaries, models healthy communication, ensures provider safety, and teaches patients appropriate interpersonal behavior. Ignoring (option A) reinforces inappropriate behavior and erodes boundaries. Responding with anger (option B) is unprofessional, escalates conflict, and models dysregulation. Immediate discharge (option D) is premature without first attempting limit-setting and may represent abandonment. Consistent, compassionate limit-setting is integral to evidence-based treatments like DBT."
  },
  {
    "id": "146",
    "recall": "THERAPEUTIC COMMUNICATION",
    "domain": "Therapeutic Interventions",
    "question": "During a session, the patient suddenly becomes quiet and withdrawn. The PMHNP states, 'You seem upset. Did I say something that bothered you?' This represents which therapeutic communication technique?",
    "options": [
      "Giving approval",
      "Confrontation",
      "Seeking clarification and exploring feelings",
      "Minimizing"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is seeking clarification and exploring feelings. This therapeutic technique invites the patient to express reactions, clarify emotional responses, and explore the therapeutic relationship. It demonstrates: (1) observation of nonverbal cues (withdrawal), (2) reflection of observations, (3) open invitation to discuss feelings, (4) validation that emotional reactions are important, and (5) acknowledgment of potential provider impact. This builds therapeutic alliance, addresses ruptures, models healthy communication, and empowers patient expression. Other therapeutic techniques include: reflection (mirroring feelings), open-ended questions (facilitating elaboration), validation (acknowledging experiences as understandable), and silence (allowing processing time). Giving approval (option A) involves praise or agreement ('That's good'), which can feel patronizing. Confrontation (option B) challenges inconsistencies or defenses ('You say you're not angry, but you're clenching your fists'). Minimizing (option D) dismisses feelings ('It's not that bad'), which is non-therapeutic. Effective communication skills are foundational to all therapeutic modalities."
  },
  {
    "id": "147",
    "recall": "ACT VS RECOVERY MODEL",
    "domain": "Therapeutic Interventions",
    "question": "A PMHNP is explaining treatment options to a patient with severe mental illness. Which statement correctly differentiates Assertive Community Treatment (ACT) from the Recovery Model?",
    "options": [
      "ACT focuses on hope and peer support; Recovery Model provides intensive case management",
      "Recovery Model emphasizes integrated multidisciplinary services; ACT focuses on self-actualization",
      "ACT provides intensive, integrated multidisciplinary community services; Recovery Model emphasizes hope, purpose, empowerment, and self-direction",
      "ACT and Recovery Model are identical approaches with the same principles"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is: ACT provides intensive, integrated multidisciplinary community services; Recovery Model emphasizes hope, purpose, empowerment, and self-direction. ACT is a service delivery model providing comprehensive, team-based care for individuals with severe mental illness (schizophrenia, bipolar disorder) and high service utilization. ACT teams include psychiatrists, nurses, social workers, peer specialists, and vocational counselors providing: 24/7 availability, medication management, housing assistance, crisis intervention, and skills training in community settings. ACT reduces hospitalizations and homelessness. The Recovery Model is a philosophical framework emphasizing that individuals with mental illness can achieve meaningful lives despite ongoing symptoms. Core principles include: hope (belief in possibility of recovery), self-determination (personal choice and autonomy), empowerment (strengths-based approach), purpose and meaning (valued roles and goals), and peer support. SAMHSA promotes recovery-oriented systems. These are complementary: ACT can be delivered using recovery principles. Understanding both guides person-centered, evidence-based care planning."
  },
  {
    "id": "148",
    "recall": "SCHIZOPHRENIFORM TRANSITION",
    "domain": "Therapeutic Interventions",
    "question": "A 22-year-old patient diagnosed with schizophreniform disorder 4 months ago continues to experience persistent hallucinations and delusions, suggesting transition to schizophrenia. What is the most appropriate next step to optimize functional outcomes?",
    "options": [
      "Wait another month to confirm the diagnosis before taking action",
      "Refer to a mental health social worker for coordinated specialty care including case management, psychoeducation, and social support",
      "Recommend group exercise classes only",
      "Discontinue all psychiatric treatment"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is to refer to a mental health social worker for coordinated specialty care including case management, psychoeducation, and social support. First-episode psychosis requires comprehensive, early intervention to improve long-term outcomes. Coordinated Specialty Care (CSC) models such as NAVIGATE and RAISE include: (1) medication management (antipsychotics at lowest effective dose), (2) individual psychotherapy (CBT for psychosis), (3) family psychoeducation (reducing expressed emotion, improving support), (4) case management (coordinating medical, housing, benefits), (5) supported employment/education (maintaining functional roles). Evidence shows CSC significantly improves symptoms, functioning, quality of life, and reduces relapse compared to standard care. Early intervention during the critical period (first 2-5 years) prevents deterioration, social isolation, and treatment resistance. Waiting (option A) delays crucial early intervention. Exercise alone (option C) is insufficient without comprehensive treatment. Discontinuing treatment (option D) risks relapse, deterioration, and poor outcomes. SAMHSA funds CSC programs nationwide emphasizing recovery-oriented, integrated care."
  },
  {
    "id": "149",
    "recall": "ASD VS ADJUSTMENT DISORDER",
    "domain": "Clinical Assessment & Diagnosis",
    "question": "A PMHNP is teaching students about trauma and stressor-related disorders. Which statement correctly distinguishes acute stress disorder (ASD) from adjustment disorder?",
    "options": [
      "ASD symptoms last at least 6 months; adjustment disorder is brief",
      "Adjustment disorder requires exposure to a traumatic event; ASD does not",
      "ASD occurs following trauma exposure, lasts 3 days to 1 month; adjustment disorder follows a stressor, begins within 3 months, lasts up to 6 months post-stressor",
      "Adjustment disorder always includes dissociative symptoms; ASD never does"
    ],
    "correctAnswer": 2,
    "rationale": "The correct answer is: ASD occurs following trauma exposure, lasts 3 days to 1 month; adjustment disorder follows a stressor, begins within 3 months, lasts up to 6 months post-stressor. Per DSM-5-TR criteria: Acute Stress Disorder requires: (1) exposure to actual or threatened death, serious injury, or sexual violence, (2) intrusion, negative mood, dissociation, avoidance, and/or arousal symptoms, (3) duration 3 days to 1 month post-trauma, (4) if symptoms persist >1 month, diagnosis changes to PTSD. Adjustment Disorder requires: (1) emotional/behavioral symptoms in response to identifiable stressor (not meeting trauma criteria—job loss, divorce, illness, relocation), (2) onset within 3 months of stressor, (3) symptoms resolve within 6 months after stressor ends, (4) marked distress or functional impairment. Key difference: ASD follows trauma (DSM Criterion A event); adjustment follows non-traumatic stressors. ASD includes dissociation; adjustment disorder may include anxiety, depression, or conduct symptoms but not required dissociation. Accurate differential diagnosis guides appropriate treatment: trauma-focused CBT for ASD versus supportive therapy for adjustment disorder."
  },
  {
    "id": "150",
    "recall": "PARKINSON LIKE SYMPTOMS",
    "domain": "Pharmacology & Prescribing",
    "question": "A 40-year-old patient on haloperidol develops tremor, muscle rigidity, bradykinesia, and shuffling gait resembling Parkinson's disease. What is the underlying mechanism of these symptoms?",
    "options": [
      "Excess serotonin in the basal ganglia",
      "Dopamine depletion in the nigrostriatal pathway due to D2 receptor blockade",
      "Excess acetylcholine from cholinergic activation",
      "Glutamate deficiency in motor pathways"
    ],
    "correctAnswer": 1,
    "rationale": "The correct answer is dopamine depletion in the nigrostriatal pathway due to D2 receptor blockade. Antipsychotics, particularly first-generation/typical agents (haloperidol, fluphenazine, chlorpromazine), block dopamine D2 receptors throughout the brain, including the nigrostriatal pathway that regulates motor control. Blocking these receptors causes relative dopamine deficiency in the basal ganglia, producing drug-induced parkinsonism (DIP): tremor (typically bilateral, unlike idiopathic Parkinson's unilateral onset), rigidity, bradykinesia (slowed movement), masked facies, and shuffling gait. This represents extrapyramidal symptoms (EPS). The imbalance between dopamine (decreased) and acetylcholine (relatively increased) underlies symptoms. Treatment includes: (1) reducing antipsychotic dose, (2) switching to lower-potency typical or atypical antipsychotic with less D2 blockade (quetiapine, clozapine), (3) adding anticholinergic agent (benztropine 1-2 mg BID, trihexyphenidyl) to restore balance. Anticholinergics work by reducing relative acetylcholine excess. Avoid in elderly due to cognitive side effects. DIP is distinct from tardive dyskinesia (chronic involuntary movements). Understanding neurotransmitter mechanisms guides rational pharmacotherapy."
  }
];

const all = JSON.parse(fs.readFileSync('questions.json', 'utf8'));
enhanced.forEach(eq => {
  all[parseInt(eq.id)-1] = eq;
});
fs.writeFileSync('questions.json', JSON.stringify(all, null, 2));
console.log('Applied 101-150');
