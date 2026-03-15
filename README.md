# AI Economics Revision App

A beginner-friendly web application for A-Level Economics students to revise and get AI-powered essay feedback.

## Features

- **Essay Marking**: Paste your economics essay and receive a predicted grade (C, B, A, A*) with feedback.
- **Flashcards**: Over 2500 flashcards covering Demand, Supply, Elasticity, Market Failure, Externalities, Inflation, Unemployment, Fiscal Policy, Monetary Policy, Formulas, and Diagrams.
- **Access Control**:
  - Free: 2 essays per week, 100 flashcards.
  - Paid (£5/month): Unlimited essays, all 2500+ flashcards.

## Tech Stack

- **Backend**: Node.js, Express, CORS
- **Frontend**: HTML, CSS, JavaScript
- **Data**: JSON-based flashcards

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/ai-econ-revision-app.git
   cd ai-econ-revision-app
   ```

2. Install backend dependencies:
   ```
   cd backend
   npm install
   ```

3. Generate flashcards (optional, already included):
   ```
   node generate_flashcards.js
   ```

4. Start the backend server:
   ```
   node server.js
   ```

5. Open the frontend:
   - Open `frontend/index.html` in your browser.
   - Or serve it via a local server if needed.

## Usage

- Toggle between Free and Paid modes using the checkbox.
- In the Essay tab, paste your essay and click "Mark Essay".
- In the Flashcards tab, click "Next" to view cards and "Flip" to see answers.

## Deployment

- **Frontend**: Can be hosted on GitHub Pages or any static host.
- **Backend**: Deploy to Heroku, Vercel, or similar Node.js hosting service.

## Contributing

Feel free to contribute by adding more flashcards or improving the grading logic.

## License

MIT License