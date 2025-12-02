const fs = require('fs');
const filePath = 'src/data/questions.ts';
let content = fs.readFileSync(filePath, 'utf8');

// List of fake topic-label citations to remove
const badCitations = [
  ' (Research Methods)',
  ' (Healthcare Administration)',
  ' (Public Health)',
  ' (Business Administration)',
  ' (Organizational Theory)',
  ' (Quality Improvement)',
  ' (Patient Education)',
  ' (Neurology)',
  ' (Emergency Psychiatry)',
  ' (Nephrology)',
  ' (Emergency Medicine)',
  ' (Medical Literature)',
  ' (Movement Disorders)',
  ' (Cultural Competence)',
  ' (Cultural Psychiatry)',
  ' (Neuroscience)',
  ' (Endocrinology)',
  ' (Neuropsychology)',
  ' (Pediatric Psychopharmacology)',
  ' (Psychotherapy Evidence)',
  ' (Psychopharmacology)',
  ' (Neuroanatomy)',
  " (Erikson's Developmental Theory)",
  ' (Neuropharmacology)',
  ' (EBP)',
  ' (Case Law)',
  ' (Legal Standards)',
  ' (Legal/Medical Ethics)',
  ' (Cognitive Assessment)',
  ' (Research Design Standards)'
];

// Keep only real authoritative sources:
// FDA, APA, ANA, DSM-5-TR, SAMHSA, CDC, ASAM, TJC, ACC/AHA, NIH, WHO, HIPAA/Ethics, Belmont Report

let count = 0;
badCitations.forEach(citation => {
  const before = content;
  content = content.split(citation + "'").join("'");
  if (before !== content) {
    count++;
    console.log(`Removed: ${citation}`);
  }
});

fs.writeFileSync(filePath, content, 'utf8');
console.log(`\nTotal bad citations removed: ${count}`);
console.log('Citations cleanup complete!');
