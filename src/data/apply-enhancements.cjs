const fs = require('fs');

// Read current questions
const allQuestions = JSON.parse(fs.readFileSync('questions.json', 'utf8'));

// Enhanced questions from agent (first 25)
const enhanced = [
  {
    "id": "1",
    "recall": "INVOLVEMENT IN SOCIAL JUSTICE, RELIGION CAMPAIGNS, LEGAL RIGHTS, GAY RIGHT ACTIVISM",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "A PMHNP working in a rural community mental health center observes that LGBTQ+ adolescent patients face significant barriers accessing gender-affirming care due to local policy restrictions. Which action best demonstrates the PMHNP's professional advocacy role according to the ANA Code of Ethics?",
    "options": [
      "Refer patients to private practice providers in urban areas for specialized care",
      "Collaborate with legal advocacy organizations and policymakers to address systemic barriers to LGBTQ+ mental health services",
      "Focus exclusively on providing individual therapy within the current system constraints",
      "Document the barriers in patient charts without taking further action"
    ],
    "correctAnswer": 1,
    "rationale": "The ANA Code of Ethics mandates advocacy for social justice and vulnerable populations, including systemic-level interventions to address health disparities. Option B demonstrates systems-level advocacy by working to change policy barriers affecting LGBTQ+ youth mental health access. Option A provides individual workarounds but does not address the systemic injustice. Option C limits practice to clinical duties without advocacy. Option D is documentation only without action to address the ethical mandate for social justice advocacy."
  },
  {
    "id": "2",
    "recall": "IS IT POSSIBLE TO GET A RANDOM SAMPLE IF YOU ARE DOING RESEARCH ON A PREOPERATIVE PATIENT... IT IS IMPOSSIBLE",
    "domain": "Scientific Foundation",
    "question": "A PMHNP researcher recruits patients from a pre-surgical anxiety clinic to study the effectiveness of a brief mindfulness intervention. What is the primary limitation of this sampling approach?",
    "options": [
      "True random sampling is impossible because participants are pre-selected by surgical scheduling, creating a convenience sample",
      "This represents a stratified random sample appropriate for the research question",
      "This is a cluster sampling method that ensures population representativeness",
      "There are no sampling limitations as long as informed consent is obtained"
    ],
    "correctAnswer": 0,
    "rationale": "When researchers recruit from pre-existing groups (e.g., surgical patients already scheduled), true random sampling is impossible because the entire eligible population cannot be accessed equally. This creates a convenience sample with inherent selection bias. Option A correctly identifies this limitation. Option B incorrectly classifies this as stratified random sampling, which requires random selection within defined strata. Option C incorrectly identifies cluster sampling. Option D ignores fundamental sampling methodology concerns that affect generalizability regardless of consent procedures."
  },
  {
    "id": "3",
    "recall": "HIGHEST LEVEL OF EVIDENCE SYSTEMIC REVIEWS OF RCTS",
    "domain": "Diagnosis and Treatment",
    "question": "A PMHNP is developing an evidence-based protocol for treating treatment-resistant depression in older adults. Which type of evidence should be prioritized when making clinical practice recommendations?",
    "options": [
      "A single large randomized controlled trial (RCT) published in a peer-reviewed journal",
      "A systematic review and meta-analysis of multiple RCTs examining antidepressant augmentation strategies",
      "Expert opinion from a renowned geriatric psychiatrist based on 30 years of clinical experience",
      "A retrospective cohort study from a major academic medical center"
    ],
    "correctAnswer": 1,
    "rationale": "According to the evidence-based practice hierarchy, Level I evidence consists of systematic reviews and meta-analyses of RCTs, providing the highest quality evidence through synthesis of multiple rigorous studies. Option B represents Level I evidence. Option A is Level II evidence (single RCT). Option C is Level VII evidence (expert opinion), the lowest level. Option D is Level IV evidence (cohort study). The PMHNP should prioritize Level I evidence when available to inform clinical practice guidelines."
  },
  {
    "id": "4",
    "recall": "CALCULATE TIME SPENT WITH PT VS RISK MANAGEMENT... INDIRECT VERSUS DIRECT PROCESSES",
    "domain": "Advanced Practice Skills",
    "question": "A PMHNP practice manager analyzes workflow efficiency and categorizes activities as either patient care time or administrative tasks including documentation, care coordination, and risk management. This analysis is best described as:",
    "options": [
      "Billable versus non-billable hours categorization",
      "Direct versus indirect clinical processes",
      "Fixed versus variable cost analysis",
      "Cost-benefit ratio calculation"
    ],
    "correctAnswer": 1,
    "rationale": "Direct processes involve face-to-face patient care activities, while indirect processes include administrative tasks, documentation, risk management, care coordination, and quality improvement that support patient care but do not involve direct patient contact. Option B correctly identifies this framework. Option A focuses on billing rather than workflow categorization. Option C relates to financial cost structures, not clinical activities. Option D assesses economic value rather than categorizing clinical processes."
  },
  {
    "id": "5",
    "recall": "NP PLANNING REFORMS... DISSEMINATE IT? 'THROUGH A COMMUNITY MEETING...'",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "A PMHNP has developed a community-based intervention to improve access to culturally responsive mental health services for immigrant families. Which dissemination method would best ensure stakeholder engagement and culturally appropriate implementation?",
    "options": [
      "Submit findings to a peer-reviewed psychiatric nursing journal for publication",
      "Host community meetings with diverse cultural representatives, interpreters, and local stakeholders",
      "Distribute an email announcement to local healthcare providers",
      "Present findings at a regional psychiatric conference via poster presentation"
    ],
    "correctAnswer": 1,
    "rationale": "Community-based interventions require stakeholder engagement and cultural adaptation for successful implementation. Option B ensures direct community involvement, cultural responsiveness through interpreters, and collaborative decision-making. Option A disseminates to academic audiences but not community stakeholders. Option C provides information but lacks dialogue and cultural adaptation. Option D reaches professional audiences but excludes community members who will implement and benefit from the intervention."
  },
  {
    "id": "6",
    "recall": "TESTIFY UNDER OATH... ATTORNEY SAYS DON'T DISCLOSE... PERSONAL OR PROFESSIONAL INTEGRITY",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "A PMHNP is subpoenaed to testify in a malpractice case. During trial preparation, the defense attorney advises the PMHNP to withhold certain clinical facts that could be damaging. Which ethical principle should guide the PMHNP's testimony?",
    "options": [
      "Fidelity to the patient's best interests",
      "Professional integrity requiring truthful testimony under oath",
      "Following the attorney's legal strategy to protect the practice",
      "Non-maleficence by avoiding harmful disclosures"
    ],
    "correctAnswer": 1,
    "rationale": "Professional integrity requires truthful testimony under oath regardless of potential consequences or attorney advice. The ANA Code of Ethics and legal system demand honesty in sworn testimony. Option B is correct. Option A may conflict with legal obligations to provide truthful testimony. Option C prioritizes legal strategy over professional ethics. Option D misapplies non-maleficence; withholding truth under oath violates professional and legal standards even if disclosure is uncomfortable."
  },
  {
    "id": "7",
    "recall": "THREE QUESTIONS ON KAVA HERBS...",
    "domain": "Scientific Foundation",
    "question": "A 45-year-old patient with generalized anxiety disorder reports taking kava supplements purchased online for the past 6 months. The PMHNP should prioritize monitoring for:",
    "options": [
      "Renal function deterioration and proteinuria",
      "Hepatotoxicity with elevated liver enzymes",
      "Cardiac arrhythmias and QTc prolongation",
      "Cerebrovascular accidents and stroke risk"
    ],
    "correctAnswer": 1,
    "rationale": "The FDA has issued warnings about kava-associated severe hepatotoxicity, including hepatitis, cirrhosis, and liver failure requiring transplantation. Option B is correct; baseline and periodic LFTs are essential. Option A is not the primary concern with kava. Option C is not associated with kava use. Option D is not a documented kava adverse effect. The PMHNP should educate about hepatotoxicity risk, monitor LFTs, and assess for symptoms like jaundice, dark urine, abdominal pain, and fatigue."
  },
  {
    "id": "8",
    "recall": "RURAL CLINIC MINORITIES NO ACCESS... LOBBY, GET AWARENESS",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "A PMHNP identifies that minority populations in a rural service area lack access to mental health services due to transportation barriers, provider shortages, and insurance gaps. Which approach best addresses these systemic health disparities?",
    "options": [
      "Offer pro-bono individual care to as many patients as possible within practice capacity",
      "Lobby state legislators for policy changes and collaborate with media to raise public awareness of rural mental health disparities",
      "Establish referral relationships with urban providers for complex cases",
      "Document the access barriers in quality improvement reports without external advocacy"
    ],
    "correctAnswer": 1,
    "rationale": "Systemic health disparities require policy-level interventions and public awareness to create sustainable change. Option B demonstrates advocacy at systems and policy levels through legislative lobbying and public education. Option A provides individual-level care but does not address systemic barriers affecting the broader population. Option C shifts problems elsewhere without solving access issues. Option D is documentation without action to address social determinants of health, which the ANA Scope and Standards requires PMHNPs to address through advocacy."
  },
  {
    "id": "9",
    "recall": "MOTHER REPORTS CHILD MAD MOST OF TIME... TEMPER TANTRUMS... I CHOSE DMDD",
    "domain": "Diagnosis and Treatment",
    "question": "A mother brings her 9-year-old son for evaluation, reporting that he is \"angry most of the time\" with severe temper outbursts 3-4 times per week at home and school for the past 14 months. Between outbursts, he remains persistently irritable. Which diagnosis best fits this presentation?",
    "options": [
      "Intermittent Explosive Disorder (IED)",
      "Oppositional Defiant Disorder (ODD)",
      "Disruptive Mood Dysregulation Disorder (DMDD)",
      "Bipolar I Disorder"
    ],
    "correctAnswer": 2,
    "rationale": "DMDD requires: (1) severe recurrent temper outbursts and (2) persistently irritable/angry mood most of the day, nearly every day, between outbursts, (3) for ≥12 months, (4) with onset before age 10. This presentation fits DMDD criteria. Option C is correct. Option A (IED) involves episodic impulsive aggression without persistent irritability between episodes. Option B (ODD) involves defiant behavior but not the chronic severe irritability required for DMDD. Option D (Bipolar) requires distinct mood episodes with mania/hypomania, not chronic irritability. (DSM-5-TR)"
  },
  {
    "id": "10",
    "recall": "START NEW CONSULTING FIRM... TOOL TO SHOW ECONOMIC VIABILITY... REVENUE AND EXPENSES",
    "domain": "Advanced Practice Skills",
    "question": "A PMHNP is preparing to launch an independent psychiatric consultation practice and needs to demonstrate economic viability to potential investors. Which financial tool is most essential for this purpose?",
    "options": [
      "A comprehensive marketing plan with social media strategy",
      "A detailed budget comparing projected revenues against anticipated expenses",
      "A mission statement outlining practice values and service philosophy",
      "A quality improvement plan with patient satisfaction metrics"
    ],
    "correctAnswer": 1,
    "rationale": "Economic viability is demonstrated through financial projections that compare anticipated revenue streams (patient visits, consultation fees, insurance reimbursements) against operating expenses (rent, staffing, supplies, malpractice insurance, licensing). Option B provides quantitative evidence of financial sustainability. Option A supports patient acquisition but does not demonstrate economic viability. Option C articulates practice values but not financial feasibility. Option D addresses quality metrics but not economic viability required by investors."
  },
  {
    "id": "11",
    "recall": "OUTPATIENT PROGRAM TO SUPPORT PATIENT WITH CHRONIC ILLNESS... ACT",
    "domain": "Diagnosis and Treatment",
    "question": "A PMHNP works with a 32-year-old patient with schizoaffective disorder who has been hospitalized 6 times in the past year due to medication non-adherence and housing instability. Which evidence-based program model would best reduce hospitalizations?",
    "options": [
      "Intensive Outpatient Program (IOP) 3 days per week",
      "Partial Hospitalization Program (PHP) with daily groups",
      "Assertive Community Treatment (ACT) with mobile multidisciplinary team",
      "Weekly individual Cognitive Behavioral Therapy (CBT)"
    ],
    "correctAnswer": 2,
    "rationale": "ACT is an intensive, team-based community treatment model specifically designed for individuals with severe mental illness and high service utilization. ACT provides 24/7 mobile crisis intervention, medication management, housing support, and case management, significantly reducing hospitalizations. Option C is correct. Option A (IOP) provides structure but lacks intensive case management and crisis services. Option B (PHP) is time-limited and facility-based, not providing community support. Option D (CBT) addresses symptoms but not the complex psychosocial needs driving hospitalizations. (SAMHSA evidence-based practices)"
  },
  {
    "id": "12",
    "recall": "APPRECIATIVE INQUIRY... FOCUSES ON STRENGTHS AND COMPETENCIES",
    "domain": "Advanced Practice Skills",
    "question": "A psychiatric unit is implementing a change initiative to improve nurse-patient therapeutic relationships. The nurse manager chooses \"Appreciative Inquiry\" as the organizational change framework. This approach primarily focuses on:",
    "options": [
      "Conducting root cause analysis of past therapeutic relationship failures",
      "Identifying existing strengths and competencies in nurse-patient interactions",
      "Analyzing financial deficits in nursing care delivery models",
      "Implementing disciplinary actions for staff with poor patient satisfaction scores"
    ],
    "correctAnswer": 1,
    "rationale": "Appreciative Inquiry is a strength-based organizational development model that focuses on discovering what works well, envisioning possibilities based on strengths, and designing changes that amplify positive practices. Option B correctly identifies this strength-focused approach. Option A represents problem-focused analysis, contrary to Appreciative Inquiry philosophy. Option C focuses on financial deficits rather than strengths. Option D is punitive rather than strength-based. Appreciative Inquiry improves engagement and sustainable change by building on existing successes."
  },
  {
    "id": "13",
    "recall": "JUST CULTURE... LEARNING FROM EXPERIENCE",
    "domain": "Advanced Practice Skills",
    "question": "A PMHNP accidentally prescribes a medication dose that exceeds the recommended range due to a calculation error, but the error is caught by the pharmacist before dispensing. Under a \"Just Culture\" framework, the organization should:",
    "options": [
      "Implement zero-tolerance discipline with immediate termination",
      "Focus on learning from the error through systems analysis while balancing individual accountability",
      "Establish strict hierarchical oversight requiring physician co-signature on all PMHNP prescriptions",
      "Assign full individual blame and require mandatory retraining"
    ],
    "correctAnswer": 1,
    "rationale": "Just Culture differentiates between human error, at-risk behavior, and reckless behavior, emphasizing system improvements and learning while maintaining appropriate accountability. Option B reflects this balanced approach through root cause analysis, process improvements (e.g., dosing calculators, alerts), and proportionate individual response. Option A represents punitive culture that discourages error reporting. Option C implements restrictive oversight without addressing system factors. Option D focuses solely on individual blame rather than system improvement. Just Culture promotes safety through transparency and learning."
  },
  {
    "id": "14",
    "recall": "PT COMPLAINED DIDN'T ADD TO CLINICAL TRIAL... CAN'T AFFORD MED... JUSTICE",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "A pharmaceutical company is recruiting participants for an antidepressant trial. A PMHNP excludes a low-income uninsured patient because the patient cannot afford to purchase the medication after the trial concludes. This exclusion violates which ethical principle?",
    "options": [
      "Beneficence - the obligation to maximize benefits",
      "Autonomy - the right to make informed decisions",
      "Justice - fair selection of research subjects regardless of socioeconomic status",
      "Veracity - truthfulness in communication"
    ],
    "correctAnswer": 2,
    "rationale": "The Belmont Report's principle of justice requires fair subject selection, ensuring that research burdens and benefits are equitably distributed. Excluding patients based on inability to pay for post-trial treatment violates justice by discriminating based on socioeconomic status. Option C is correct. Option A (beneficence) relates to maximizing benefits but not selection equity. Option B (autonomy) involves informed consent, not selection fairness. Option D (veracity) concerns truthfulness, not equitable access. Research protocols should address post-trial access to beneficial treatments."
  },
  {
    "id": "15",
    "recall": "CHILD TELLS YOU HE IS GAY... DON'T TELL PARENTS",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "A 16-year-old patient discloses his sexual orientation to the PMHNP during an individual session and specifically requests that this information not be shared with his parents. There are no safety concerns. What is the PMHNP's most appropriate action?",
    "options": [
      "Inform the parents immediately as they have legal rights to all health information",
      "Maintain confidentiality and honor the adolescent's request",
      "Document the disclosure in the shared medical record accessible to parents through the patient portal",
      "Refuse to continue treatment unless the patient agrees to parent notification"
    ],
    "correctAnswer": 1,
    "rationale": "Adolescent confidentiality is essential for building therapeutic alliance and encouraging disclosure of sensitive information. When there are no safety concerns (suicidality, abuse, harm to others), PMHNPs should maintain confidentiality regarding sexual orientation, sexual activity, and mental health treatment content. Option B is correct per HIPAA privacy rules and professional ethics. Option A violates adolescent privacy rights and damages therapeutic relationship. Option C indirectly discloses confidential information. Option D is coercive and abandons the patient. The PMHNP should encourage family communication while respecting adolescent autonomy."
  },
  {
    "id": "16",
    "recall": "EHR DOCUMENTATION ACCOUNTABILITY... VALIDITY PROVEN... ELECTRONIC SIGNATURE",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "During a malpractice lawsuit, the plaintiff's attorney questions the validity and authorship of electronic health record (EHR) documentation. What component of the EHR provides legal proof of authorship and accountability?",
    "options": [
      "Automatic timestamp showing date and time of entry",
      "Provider's electronic signature and authentication credentials",
      "Unique user login identification number",
      "Patient demographic information in the header"
    ],
    "correctAnswer": 1,
    "rationale": "Electronic signatures provide legal authentication and non-repudiation, verifying that the identified provider created and approved the documentation. Option B is correct as it establishes legal accountability. Option A shows timing but not authorship. Option C demonstrates login but not final authentication of the note. Option D identifies the patient, not the author. Electronic signatures meet legal requirements for medical record authentication and are admissible in court as evidence of provider accountability and documentation validity."
  },
  {
    "id": "17",
    "recall": "TARASOFF... WARN PERSON IN DANGER",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "During a therapy session, a patient with paranoid delusions makes specific, credible threats to harm his ex-girlfriend, naming her and describing detailed plans. According to Tarasoff v. Regents of University of California, the PMHNP has a legal duty to:",
    "options": [
      "Pursue involuntary psychiatric commitment exclusively",
      "Warn the intended victim and/or notify law enforcement to protect her from danger",
      "Maintain absolute confidentiality as required by HIPAA",
      "Document the threat and report only to Child Protective Services"
    ],
    "correctAnswer": 1,
    "rationale": "Tarasoff v. Regents established that mental health providers have a duty to protect identifiable victims when patients make credible threats of serious harm. This duty supersedes confidentiality and requires warning the victim and/or notifying law enforcement. Option B is correct. Option A may be part of risk management but does not fulfill the duty to warn the victim. Option C incorrectly prioritizes confidentiality over victim safety; HIPAA allows disclosures to prevent serious harm. Option D is irrelevant unless child abuse is involved. The PMHNP must balance therapeutic relationship with legal and ethical duty to protect."
  },
  {
    "id": "18",
    "recall": "CLINICIAN DISCUSSED BENEFIT... SENT MED... WHAT DID HE DO WRONG? SIGN A CONSENT FORM",
    "domain": "Ethics, Legal Principles, and Cultural Care",
    "question": "A PMHNP verbally discusses the risks, benefits, and alternatives of starting clozapine with a patient with treatment-resistant schizophrenia. The patient verbally agrees, and the PMHNP prescribes the medication but does not obtain a written signature. This scenario represents a violation of:",
    "options": [
      "HIPAA privacy regulations",
      "Informed consent documentation requirements",
      "Beneficence principle",
      "Standard of care for schizophrenia treatment"
    ],
    "correctAnswer": 1,
    "rationale": "While informed consent is a process involving discussion and voluntary agreement, legal validity requires documented evidence, especially for high-risk medications like clozapine. Option B is correct; written documentation protects both patient rights and provider liability. Option A (HIPAA) governs privacy, not consent. Option C (beneficence) relates to acting in patient's best interest, not documentation. Option D refers to appropriate treatment selection. Best practice for high-risk medications includes written informed consent documenting discussion of risks (agranulocytosis, seizures, myocarditis), required monitoring, and patient understanding."
  },
  {
    "id": "19",
    "recall": "PATIENT GETTING INFO FROM INTERNET... DISCUSSED AND VERIFIED WITH PROVIDER",
    "domain": "Advanced Practice Skills",
    "question": "A patient with generalized anxiety disorder brings information from an online health forum suggesting that their SSRI medication causes cancer. The patient appears distressed. What is the PMHNP's best response?",
    "options": [
      "\"You should stop using internet health forums as they spread misinformation\"",
      "\"Let's review this information together and discuss what evidence-based research actually shows about SSRI safety\"",
      "\"Online medical information is always unreliable and should be ignored\"",
      "\"You should follow the advice from the forum and discontinue the medication\""
    ],
    "correctAnswer": 1,
    "rationale": "The PMHNP should validate the patient's concerns, review online information collaboratively, and provide evidence-based guidance from authoritative sources (FDA, peer-reviewed research). Option B demonstrates therapeutic communication and shared decision-making. Option A is dismissive and damages therapeutic alliance. Option C is an absolute statement that discourages patient engagement and ignores that some online resources (NIH, Mayo Clinic) are reliable. Option D is dangerous and abandons professional responsibility. The PMHNP should assess health literacy and guide patients to reputable sources."
  },
  {
    "id": "20",
    "recall": "ASSESS PT TAKING RISPERDAL? WAIST CIRCUMFERENCE... I CHOSE BMI",
    "domain": "Scientific Foundation",
    "question": "A 28-year-old patient has been taking risperidone 4 mg daily for schizophrenia for 6 months. Which monitoring parameters are most essential for detecting metabolic side effects?",
    "options": [
      "Thyroid-stimulating hormone (TSH) and free T4 levels",
      "Body mass index (BMI), waist circumference, fasting glucose, and lipid panel",
      "Serum creatinine and blood urea nitrogen (BUN)",
      "Serum lithium level and renal function"
    ],
    "correctAnswer": 1,
    "rationale": "Second-generation antipsychotics (SGAs) like risperidone carry significant metabolic risk including weight gain, diabetes, and dyslipidemia. APA guidelines recommend baseline and periodic monitoring of weight, BMI, waist circumference, fasting glucose, and lipid panel. Option B is correct. Option A monitors thyroid function, not relevant for risperidone. Option C assesses renal function, not the primary metabolic concerns. Option D is for lithium monitoring. PMHNPs should monitor metabolic parameters at baseline, 4 weeks, 8 weeks, 12 weeks, then quarterly. (APA Practice Guidelines)"
  },
  {
    "id": "21",
    "recall": "MMSE SEVERE COGNITION... 17 AND 18",
    "domain": "Advanced Practice Skills",
    "question": "A 78-year-old patient completes the Mini-Mental State Examination (MMSE) and scores 17 out of 30. This score indicates:",
    "options": [
      "Normal cognitive function for age",
      "Mild cognitive impairment",
      "Moderate cognitive impairment",
      "Superior cognitive functioning"
    ],
    "correctAnswer": 2,
    "rationale": "MMSE scoring interpretation: 24-30 indicates normal cognition, 18-23 indicates mild impairment, 10-17 indicates moderate impairment, and <10 indicates severe impairment. A score of 17 falls in the moderate impairment range (Option C). Option A is incorrect; normal is ≥24. Option B is incorrect; mild is 18-23. Option D is clearly incorrect. The PMHNP should conduct further assessment including detailed history, functional assessment, laboratory workup to rule out reversible causes (B12, thyroid, depression), and consider neuroimaging and referral to neurology if indicated."
  },
  {
    "id": "22",
    "recall": "DIAGNOSED ALZHEIMER'S 3 YRS AGO (MMSE 29)... NOW 26",
    "domain": "Diagnosis and Treatment",
    "question": "A 72-year-old patient was diagnosed with Alzheimer's dementia 3 years ago with an initial MMSE of 29. Current MMSE is 26, representing minimal decline. This trajectory is atypical for Alzheimer's disease. The PMHNP should:",
    "options": [
      "Increase donepezil (Aricept) dosage immediately",
      "Reconsider the original diagnosis and evaluate for alternative causes such as depression or mild cognitive impairment",
      "Initiate hospice referral for end-of-life planning",
      "Reassure the family that this is normal progression"
    ],
    "correctAnswer": 1,
    "rationale": "Alzheimer's dementia typically shows progressive decline of 2-4 points per year on MMSE. Minimal decline over 3 years (29→26, only 1 point/year) is atypical and warrants reconsidering the diagnosis. Option B is correct; evaluate for depression (pseudodementia), mild cognitive impairment (MCI), medication effects, or other reversible causes. Option A treats without reassessing diagnosis. Option C is premature given minimal functional decline. Option D provides false reassurance. The PMHNP should obtain comprehensive neuropsychological testing, review medications, assess mood, and consider neuroimaging to clarify diagnosis."
  },
  {
    "id": "23",
    "recall": "ACE INHIBITORS TREAT CHF",
    "domain": "Scientific Foundation",
    "question": "A 65-year-old patient with schizophrenia and newly diagnosed congestive heart failure (CHF) is being started on cardiac medications by their primary care provider. The PMHNP should anticipate which first-line CHF medication class in the treatment plan?",
    "options": [
      "ACE inhibitors (e.g., lisinopril, enalapril)",
      "Beta-blockers (e.g., metoprolol, carvedilol)",
      "Loop diuretics (e.g., furosemide)",
      "Cardiac glycosides (e.g., digoxin)"
    ],
    "correctAnswer": 0,
    "rationale": "ACE inhibitors are first-line treatment for CHF with reduced ejection fraction, demonstrating mortality reduction and symptom improvement per ACC/AHA guidelines. Option A is correct. Beta-blockers (Option B) are also first-line but typically started after ACE inhibitors are stabilized. Loop diuretics (Option C) provide symptomatic relief but do not reduce mortality. Digoxin (Option D) is adjunctive therapy, not first-line. The PMHNP should monitor for drug interactions between cardiac medications and antipsychotics, particularly QTc prolongation risk."
  },
  {
    "id": "24",
    "recall": "AGGRESSIVE PATIENT BENZO NO EFFECT... IM GEODON",
    "domain": "Diagnosis and Treatment",
    "question": "A 34-year-old patient with bipolar I disorder, current episode manic with psychotic features, presents to the emergency department with severe agitation and aggression. After verbal de-escalation fails and IM lorazepam shows minimal effect, what is the most appropriate next pharmacological intervention?",
    "options": [
      "Physical restraints without additional medication",
      "IM ziprasidone (Geodon) or haloperidol",
      "Oral SSRI for mood stabilization",
      "Seclusion without medication"
    ],
    "correctAnswer": 1,
    "rationale": "For acute agitation unresponsive to verbal de-escalation and benzodiazepines, IM antipsychotics (ziprasidone, haloperidol, olanzapine) are indicated. Option B is correct. IM ziprasidone is effective for acute bipolar mania with favorable side effect profile; haloperidol is alternative but higher EPS risk. Option A uses restrictive intervention without adequate pharmacologic management. Option C is inappropriate; SSRIs are not indicated for mania and oral medications are impractical in acute agitation. Option D is excessively restrictive. Best practice: least restrictive intervention, medication before restraint, monitor for oversedation and QTc prolongation."
  },
  {
    "id": "25",
    "recall": "YOUNG FEMALE ON DEPAKOTE... WHAT TEST?",
    "domain": "Scientific Foundation",
    "question": "A 22-year-old woman with bipolar II disorder is being started on divalproex (Depakote) for mood stabilization. Which baseline laboratory tests are mandatory before initiating this medication?",
    "options": [
      "Pregnancy test (hCG), liver function tests (LFTs), complete blood count (CBC)",
      "Thyroid-stimulating hormone (TSH) only",
      "Renal function panel (BUN, creatinine)",
      "Fasting lipid panel and hemoglobin A1c"
    ],
    "correctAnswer": 0,
    "rationale": "Valproate carries FDA Category X (now Category D) teratogenicity risk, causing neural tube defects, developmental delays, and multiple congenital anomalies. Baseline pregnancy testing is mandatory in women of childbearing potential, along with contraception counseling. LFTs are required due to hepatotoxicity risk (especially in children). CBC monitors for thrombocytopenia. Option A is correct. Option B monitors thyroid (relevant for lithium, not valproate). Option C monitors renal function (relevant for lithium). Option D assesses metabolic parameters (relevant for SGAs). The PMHNP must document contraception, obtain informed consent about teratogenicity, and consider alternatives in women of childbearing age. (FDA Black Box Warning)"
  }
];

// Replace first 25
for (let i = 0; i < 25; i++) {
  allQuestions[i] = enhanced[i];
}

// Save
fs.writeFileSync('questions.json', JSON.stringify(allQuestions, null, 2));
console.log('✓ Successfully enhanced first 25 questions');
console.log('✓ Total questions:', allQuestions.length);
console.log('✓ Remaining to enhance: questions 26-373 (348 questions)');
