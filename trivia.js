const readline = require('readline');

// Set up the terminal so the game can read input and show output.
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// This array stores the quiz questions and their answer choices.
const triviaQuestions = [
  {
    question: "What does API stand for?",
    choices: ["Application Programming Interface", "Apple Pie Ingredients", "Advanced Program Integration"],
    correctAnswer: 1 // We use 1, 2, or 3 based on what the user will type
  },
  {
    question: "Which keyword is used to declare a constant in JavaScript?",
    choices: ["var", "let", "const"],
    correctAnswer: 3
  },
  {
    question: "What is the output of typeof null in JavaScript?",
    choices: ["null", "object", "undefined"],
    correctAnswer: 2
  }
];

// These values track the score and where the player is in the quiz.
let score = 0;
let currentQuestionIndex = 0;
let gameTimer;
const TIME_LIMIT = 30; // Total seconds allowed for the quiz

// End the game and show the final score.
function endGame(reason) {
  clearTimeout(gameTimer); // Stop the timer if they finish before time runs out
  console.log("\n=================================");
  console.log(`GAME OVER: ${reason}`);
  console.log(`Your final score is: ${score} out of ${triviaQuestions.length}`);
  console.log("=================================\n");
  rl.close(); // Close the CLI interface
}

// Start the timer so the quiz has a time limit.
function startTimer() {
  gameTimer = setTimeout(() => {
    endGame("Time is up!");
  }, TIME_LIMIT * 1000); // setTimeout uses milliseconds
}

function askQuestion() {
  // Stop when all questions are done.
  if (currentQuestionIndex >= triviaQuestions.length) {
    endGame("You completed the quiz!");
    return;
  }

  // Pick the question for the current round.
  const currentQ = triviaQuestions[currentQuestionIndex];
  
  console.log(`\nQuestion ${currentQuestionIndex + 1}: ${currentQ.question}`);
  
  // Show each answer choice for the current question.
  currentQ.choices.forEach((choice, index) => {
    console.log(`${index + 1}) ${choice}`);
  });

  // Ask the player to choose an answer.
  rl.question("Select your answer (1-3): ", (answer) => {
    // Turn the typed text into a number.
    const userAnswer = parseInt(answer, 10);

    // Check the answer and give quick feedback.
    if (userAnswer === currentQ.correctAnswer) {
      console.log("✅ Correct!");
      score++; // Increment score
    } else {
      console.log(`❌ Incorrect. The correct answer was option ${currentQ.correctAnswer}.`);
    }

    // Move to the next question.
    currentQuestionIndex++;
    askQuestion();
  });
}

function startGame() {
  // Start the game and greet the player.
  console.log("Welcome to the JavaScript CLI Trivia!");
  console.log(`You have ${TIME_LIMIT} seconds to complete the quiz. Good luck!`);
  
  startTimer();
  askQuestion();
}

// Initialize the app
startGame();