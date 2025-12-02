// This script will be run to generate the questions from your provided data
// Run: node scripts/generate-questions.js

const fs = require('fs');
const path = require('path');

// I'll paste your 656 questions here in the proper format
// This is just a template - you'll paste the actual questions

const questionsData = [
  // Your 656 questions will go here
];

const output = `import { Question } from '../types';

export const questions: Question[] = ${JSON.stringify(questionsData, null, 2)};
`;

fs.writeFileSync(
  path.join(__dirname, '..', 'src', 'data', 'questions.ts'),
  output,
  'utf8'
);

console.log('✅ Successfully generated questions.ts with', questionsData.length, 'questions');
