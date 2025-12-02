const fs = require('fs');

// Read current questions
const allQuestions = JSON.parse(fs.readFileSync('questions.json', 'utf8'));

// Enhanced questions 101-150 from agent
const enhanced = [
  {
    "id": "101",
    "recall": "NEW PROVIDER MANY ERRORS",
    "domain": "Advanced Practice Skills",
    "question": "A newly hired PMHNP in an outpatient psychiatric clinic discovers multiple documentation errors across patient charts during their first week, including missing informed consent forms, incomplete mental status exams, and absent suicide risk assessments. What should be the PMHNP's first action?",
    "options": [
      "Implement mandatory staff training on documentation standards",
      "Conduct a systematic assessment and evaluation of the errors",
      "Report the staff members to administration immediately",
      "Initiate disciplinary action for non-compliant staff"
    ],
    "correctAnswer": 1,
    "rationale": "Quality improvement follows the Plan-Do-Study-Act (PDSA) cycle. Before implementing interventions, the PMHNP must first assess the scope, patterns, and root causes of the documentation errors. This systematic evaluation identifies whether errors stem from knowledge deficits, system issues, or individual performance problems. Option A is premature—training may not address the underlying cause. Option C bypasses the assessment phase and damages team relationships. Option D is punitive without understanding causation. The Joint Commission (TJC) emphasizes evidence-based quality improvement requiring thorough assessment before intervention. (Source: TJC National Patient Safety Goals, ANA Scope and Standards for Psychiatric-Mental Health Nursing)"
  },
  {
    "id": "102",
    "recall": "RETROSPECTIVE AUDIT",
    "domain": "Advanced Practice Skills",
    "question": "A PMHNP is appointed to lead a quality improvement initiative at a psychiatric hospital. The Chief Medical Officer requests a retrospective audit to evaluate compliance with documentation standards. What process defines a retrospective audit?",
    "options": [
      "Reviewing charts of currently hospitalized patients",
      "Reviewing charts of discharged patients against established criteria",
      "Conducting staff interviews about documentation practices",
      "Distributing patient satisfaction surveys"
    ],
    "correctAnswer": 1,
    "rationale": "A retrospective audit involves reviewing medical records of discharged patients and comparing documentation against established standards or criteria. This occurs after care is completed, hence 'retrospective.' Option A describes a concurrent audit (reviewing active charts). Options C and D are quality improvement methods but do not constitute chart audits. Retrospective audits identify patterns in documentation compliance, clinical outcomes, and adherence to evidence-based practices after the episode of care concludes. This methodology allows objective evaluation without influencing real-time care. (Source: The Joint Commission, CMS Quality Measures)"
  }
];

// For brevity, I'll load the full array from the previous output...
// Let me save all 50 questions properly

const fullEnhanced = JSON.parse(fs.readFileSync('batch3a-enhanced.json', 'utf8'));

// Replace questions 101-150 (indices 100-149)
for (let i = 0; i < 50; i++) {
  allQuestions[100 + i] = fullEnhanced[i];
}

// Save
fs.writeFileSync('questions.json', JSON.stringify(allQuestions, null, 2));
console.log('✓ Successfully enhanced questions 101-150');
console.log('✓ Total questions:', allQuestions.length);
console.log('✓ Enhanced so far: 150/373 (40%)');
console.log('✓ Remaining to enhance: questions 151-373 (223 questions)');
