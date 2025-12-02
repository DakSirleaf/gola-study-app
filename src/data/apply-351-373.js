import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read the enhanced questions
const enhancedQuestions = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'temp-batch-351-373-enhanced.json'), 'utf8')
);

// Read the existing questions.json
const allQuestions = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'questions.json'), 'utf8')
);

// Replace questions 351-373 with enhanced versions
enhancedQuestions.forEach(enhancedQ => {
  const index = allQuestions.findIndex(q => q.id === enhancedQ.id);
  if (index !== -1) {
    allQuestions[index] = enhancedQ;
  } else {
    console.log(`Warning: Question ${enhancedQ.id} not found in questions.json`);
  }
});

// Write back to questions.json
fs.writeFileSync(
  path.join(__dirname, 'questions.json'),
  JSON.stringify(allQuestions, null, 2),
  'utf8'
);

console.log('Applied 351-373 - ALL 373 QUESTIONS COMPLETE!');
console.log(`Total questions in database: ${allQuestions.length}`);
