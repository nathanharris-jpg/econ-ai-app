// Get references to HTML elements
const essayText = document.getElementById('essay-text');
const markButton = document.getElementById('mark-button');
const resultsDiv = document.getElementById('results');
const gradeP = document.getElementById('grade');
const feedbackUl = document.getElementById('feedback');
const essayCountSpan = document.getElementById('essay-count');
const paidToggle = document.getElementById('paid-toggle');
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');
const flashcardCountSpan = document.getElementById('flashcard-count');
const flashcardQuestion = document.getElementById('flashcard-question');
const flipButton = document.getElementById('flip-button');
const nextButton = document.getElementById('next-button');

// Load flashcards
let allFlashcards = [];
let currentFlashcardIndex = 0;
let showingAnswer = false;

async function loadFlashcards() {
  try {
    const response = await fetch('http://localhost:3000/flashcards');
    allFlashcards = await response.json();
  } catch (error) {
    console.error('Error loading flashcards:', error);
  }
}

// Initialize
loadFlashcards();

// Access control
let isPaid = localStorage.getItem('isPaid') === 'true';
paidToggle.checked = isPaid;

// Usage tracking
function getWeekKey() {
  const now = new Date();
  const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
  return startOfWeek.toISOString().split('T')[0];
}

let essayCount = parseInt(localStorage.getItem(`essays-${getWeekKey()}`) || '0');
essayCountSpan.textContent = essayCount;

// Update UI based on access
function updateAccess() {
  isPaid = paidToggle.checked;
  localStorage.setItem('isPaid', isPaid);
  if (isPaid) {
    essayCountSpan.textContent = 'Unlimited';
    flashcardCountSpan.textContent = allFlashcards.length;
  } else {
    essayCountSpan.textContent = essayCount;
    flashcardCountSpan.textContent = '100';
  }
}

paidToggle.addEventListener('change', updateAccess);
updateAccess();

// Tab switching
tabButtons.forEach(button => {
  button.addEventListener('click', () => {
    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.add('hidden'));
    button.classList.add('active');
    document.getElementById(button.dataset.tab + '-tab').classList.remove('hidden');
  });
});

// Essay marking
markButton.addEventListener('click', async () => {
  if (!isPaid && essayCount >= 2) {
    alert('Free users can only mark 2 essays per week. Upgrade to paid for unlimited access.');
    return;
  }

  const essay = essayText.value.trim();
  if (!essay) {
    alert('Please enter an essay to mark.');
    return;
  }

  try {
    const response = await fetch('http://localhost:3000/grade-essay', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ essay: essay })
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();

    gradeP.textContent = `Predicted Grade: ${data.grade}`;
    feedbackUl.innerHTML = '';
    data.feedback.forEach(point => {
      const li = document.createElement('li');
      li.textContent = point;
      feedbackUl.appendChild(li);
    });

    resultsDiv.classList.remove('hidden');

    if (!isPaid) {
      essayCount++;
      localStorage.setItem(`essays-${getWeekKey()}`, essayCount);
      essayCountSpan.textContent = essayCount;
    }

  } catch (error) {
    console.error('Error:', error);
    alert('There was an error marking the essay. Make sure the backend server is running.');
  }
});

// Flashcards
function getAvailableFlashcards() {
  if (isPaid) {
    return allFlashcards;
  } else {
    return allFlashcards.slice(0, 100);
  }
}

function showFlashcard() {
  const available = getAvailableFlashcards();
  if (available.length === 0) return;

  const card = available[currentFlashcardIndex % available.length];
  if (showingAnswer) {
    flashcardQuestion.textContent = card.answer;
  } else {
    flashcardQuestion.textContent = card.question;
  }
}

flipButton.addEventListener('click', () => {
  showingAnswer = !showingAnswer;
  showFlashcard();
});

nextButton.addEventListener('click', () => {
  currentFlashcardIndex++;
  showingAnswer = false;
  showFlashcard();
});

// Initial flashcard display
showFlashcard();