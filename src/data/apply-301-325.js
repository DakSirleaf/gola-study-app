import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read the enhanced questions
const enhancedQuestions = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'temp-batch-301-325.json'), 'utf8')
);

// Read the main questions file
const questions = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'questions.json'), 'utf8')
);

// Replace questions 301-325
enhancedQuestions.forEach(enhancedQ => {
  const index = questions.findIndex(q => q.id === enhancedQ.id);
  if (index !== -1) {
    questions[index] = enhancedQ;
  } else {
    // If question doesn't exist, add it
    questions.push(enhancedQ);
  }
});

// Sort questions by ID to maintain order
questions.sort((a, b) => parseInt(a.id) - parseInt(b.id));

// Write back to questions.json
fs.writeFileSync(
  path.join(__dirname, 'questions.json'),
  JSON.stringify(questions, null, 2),
  'utf8'
);

console.log('Applied 301-325');
