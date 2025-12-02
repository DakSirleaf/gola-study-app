import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read the enhanced questions
const enhancedQuestions = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'enhanced-226-250.json'), 'utf8')
);

// Read the main questions file
const questionsPath = path.join(__dirname, 'questions.json');
const questions = JSON.parse(fs.readFileSync(questionsPath, 'utf8'));

// Replace questions 226-250 with enhanced versions
enhancedQuestions.forEach(enhancedQ => {
  const index = questions.findIndex(q => q.id === enhancedQ.id);
  if (index !== -1) {
    questions[index] = enhancedQ;
  }
});

// Write back to questions.json
fs.writeFileSync(questionsPath, JSON.stringify(questions, null, 2), 'utf8');

console.log('Applied 226-250 (FIXED)');
