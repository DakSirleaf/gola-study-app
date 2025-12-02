import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read the enhanced questions
const enhancedQuestions = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'temp-batch-276-300-enhanced.json'), 'utf8')
);

// Read the existing questions.json
const questions = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'questions.json'), 'utf8')
);

// Create a map of enhanced questions by ID for quick lookup
const enhancedMap = {};
enhancedQuestions.forEach(q => {
  enhancedMap[q.id] = q;
});

// Replace questions 276-300 with enhanced versions
const updatedQuestions = questions.map(q => {
  if (enhancedMap[q.id]) {
    return enhancedMap[q.id];
  }
  return q;
});

// Write back to questions.json
fs.writeFileSync(
  path.join(__dirname, 'questions.json'),
  JSON.stringify(updatedQuestions, null, 2),
  'utf8'
);

console.log('Applied 276-300');
