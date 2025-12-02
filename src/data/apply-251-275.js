import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read the enhanced questions
const enhancedQuestions = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'temp-batch-251-275.json'), 'utf8')
);

// Read the main questions file
const questionsPath = path.join(__dirname, 'questions.json');
const allQuestions = JSON.parse(fs.readFileSync(questionsPath, 'utf8'));

// Replace questions 251-275 with enhanced versions
enhancedQuestions.forEach(enhancedQ => {
  const index = allQuestions.findIndex(q => q.id === enhancedQ.id);
  if (index !== -1) {
    allQuestions[index] = enhancedQ;
  } else {
    // If question doesn't exist, add it
    allQuestions.push(enhancedQ);
  }
});

// Sort questions by ID to maintain order
allQuestions.sort((a, b) => parseInt(a.id) - parseInt(b.id));

// Write back to questions.json
fs.writeFileSync(questionsPath, JSON.stringify(allQuestions, null, 2), 'utf8');

console.log('Applied 251-275');
