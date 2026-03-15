// Import required modules
const express = require('express');
const cors = require('cors');
const fs = require('fs');

// Create an Express application
const app = express();

// Use CORS to allow requests from the frontend
app.use(cors());

// Parse JSON bodies
app.use(express.json());

// Load flashcards data (though not used in this simple app, it's here for future use)
const flashcards = JSON.parse(fs.readFileSync('flashcards.json', 'utf8'));

// Define the /grade-essay route
app.post('/grade-essay', (req, res) => {
  // Get the essay from the request body
  const essay = req.body.essay || '';

  // Simple grading logic
  const length = essay.length;
  const keywords = ['demand', 'supply', 'elasticity', 'market', 'inflation', 'unemployment', 'policy'];
  const keywordCount = keywords.filter(keyword => essay.toLowerCase().includes(keyword)).length;

  let grade;
  let feedback = [];

  if (length > 1500 && keywordCount > 6) {
    grade = 'A*';
    feedback.push('Excellent essay length and use of key economic terms.');
  } else if (length > 1000 && keywordCount > 4) {
    grade = 'A';
    feedback.push('Good essay with solid content and terminology.');
  } else if (length > 500 && keywordCount > 2) {
    grade = 'B';
    feedback.push('Decent essay, but could use more depth and economic concepts.');
  } else {
    grade = 'C';
    feedback.push('Essay needs more content and inclusion of key economic terms.');
  }

  // Additional feedback points
  if (length < 300) {
    feedback.push('Your essay is quite short. Aim for at least 500 words.');
  }
  if (keywordCount < 3) {
    feedback.push('Include more economic keywords like demand, supply, elasticity.');
  }

  // Send the response
  res.json({
    grade: grade,
    feedback: feedback
  });
});

// API route to get flashcards
app.get('/flashcards', (req, res) => {
  res.json(flashcards);
});

// Start the server on port 3000
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});