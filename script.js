const defaultQuestions = [
  { question: "Which planet is closest to the Sun?", answers: ["Venus", "Mercury", "Mars", "Earth"], correct: 1 },
  { question: "Which is the largest planet in our solar system?", answers: ["Saturn", "Neptune", "Jupiter", "Uranus"], correct: 2 },
  { question: "Which planet is known as the Red Planet?", answers: ["Mars", "Venus", "Jupiter", "Mercury"], correct: 0 },
  { question: "Which is the hottest planet in our solar system?", answers: ["Mercury", "Mars", "Jupiter", "Venus"], correct: 3 },
  { question: "What is the name of our galaxy?", answers: ["Andromeda", "Milky Way", "Triangulum", "Whirlpool"], correct: 1 },
  { question: "Who was the first person to walk on the Moon?", answers: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "John Glenn"], correct: 2 },
  { question: "Who was the first human in space?", answers: ["Yuri Gagarin", "Alan Shepard", "Neil Armstrong", "Valentina Tereshkova"], correct: 0 },
  { question: "What is Saturn's largest moon?", answers: ["Europa", "Titan", "Ganymede", "Triton"], correct: 1 },
  { question: "What was the first artificial satellite to orbit Earth?", answers: ["Explorer 1", "Voyager 1", "Sputnik 1", "Hubble"], correct: 2 },
  { question: "About how long does sunlight take to reach Earth?", answers: ["8 minutes", "8 seconds", "8 hours", "8 days"], correct: 0 },
  { question: "Which planet rotates tipped almost on its side?", answers: ["Neptune", "Mars", "Venus", "Uranus"], correct: 3 },
  { question: "What is the largest volcano on Mars?", answers: ["Mauna Loa", "Olympus Mons", "Etna", "Maxwell Montes"], correct: 1 },
  { question: "What does a light year measure?", answers: ["Time", "Brightness", "Distance", "Speed"], correct: 2 },
  { question: "Who was the first Canadian to walk in space?", answers: ["Chris Hadfield", "Marc Garneau", "Roberta Bondar", "Julie Payette"], correct: 0 },
  { question: "What is the farthest planet from the Sun?", answers: ["Uranus", "Saturn", "Pluto", "Neptune"], correct: 3 }
];

const QUESTIONS_PER_GAME = 10;

// Returns a shuffled copy of array
function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Shuffle the array, then take the first 10
function pickQuestions(questions) {
  return shuffle(questions).slice(0, QUESTIONS_PER_GAME);
}

const quizSection = document.getElementById("quiz-section");
const resultsSection = document.getElementById("results-section");
const quizForm = document.getElementById("quiz-form");
const progress = document.getElementById("progress");
const questionText = document.getElementById("question-text");
const answerOptions = document.getElementById("answer-options");
const quizError = document.getElementById("quiz-error");
const scoreText = document.getElementById("score-text");
const playAgainButton = document.getElementById("play-again");

let gameQuestions = [];
let currentIndex = 0;
let score = 0;

// Reset and begin new game
function startGame() {
  gameQuestions = pickQuestions([...defaultQuestions, ...savedQuestions]);
  currentIndex = 0;
  score = 0;
  resultsSection.hidden = true;
  quizSection.hidden = false;
  showQuestion();
}

// Display current question with radio buttons
function showQuestion() {
  const current = gameQuestions[currentIndex];
  progress.textContent = `Question ${currentIndex + 1} of ${gameQuestions.length}`;
  questionText.textContent = current.question;
  answerOptions.innerHTML = "";
  quizError.textContent = "";

  current.answers.forEach((answer, index) => {
    const label = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = index;
    label.append(radio, answer);
    answerOptions.append(label);
  });
}

function showResults() {
  quizSection.hidden = true;
  resultsSection.hidden = false;
  scoreText.textContent = `You answered ${score} out of ${gameQuestions.length} correctly.`;
}

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const selected = quizForm.querySelector('input[name="answer"]:checked');
  if (!selected) {
    quizError.textContent = "Please choose an answer.";
    return;
  }

  if (Number(selected.value) === gameQuestions[currentIndex].correct) {
    score++;
  }
  currentIndex++;

  if (currentIndex < gameQuestions.length) {
    showQuestion();
  } else {
    showResults();
  }
});

playAgainButton.addEventListener("click", startGame);

const STORAGE_KEY = "spaceTriviaQuestions";

const addForm = document.getElementById("add-form");
const addMessage = document.getElementById("add-message");

// Read saved questions; use an empty list if there are none or they can't be read
function loadQuestions() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

const savedQuestions = loadQuestions();

addForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const question = document.getElementById("new-question").value.trim();
  const answers = [0, 1, 2, 3].map((i) => document.getElementById(`answer-${i}`).value.trim());
  const correct = document.getElementById("correct-answer").value;

  if (!question || answers.includes("") || correct === "") {
    addMessage.className = "error";
    addMessage.textContent = "Please fill out every field.";
    return;
  }

  savedQuestions.push({ question, answers, correct: Number(correct) });

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedQuestions));
  } catch {
    savedQuestions.pop();
    addMessage.className = "error";
    addMessage.textContent = "Your browser could not save the question.";
    return;
  }

  addForm.reset();
  addMessage.className = "";
  addMessage.textContent = "Question saved! It can appear from your next game.";
});

startGame();