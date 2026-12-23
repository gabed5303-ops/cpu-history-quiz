const questions = [
  {
    category: "ORIGINS",
    question: "Which machine is often described as the first general-purpose electronic digital computer?",
    answers: ["ENIAC", "UNIVAC I", "IBM System/360", "Intel 4004"],
    correct: 0,
    explanation: "ENIAC was completed in 1945 and helped usher in the electronic computing era.",
  },
  {
    category: "THE MICROPROCESSOR",
    question: "Which company introduced the 4004, widely recognized as the first commercially available microprocessor?",
    answers: ["Motorola", "Intel", "Texas Instruments", "Fairchild"],
    correct: 1,
    explanation: "Intel's 4004, released in 1971, put a programmable CPU on a single chip.",
  },
  {
    category: "A NEW ARCHITECTURE",
    question: "The 8086, introduced in 1978, became the starting point for which processor architecture family?",
    answers: ["ARM", "PowerPC", "x86", "SPARC"],
    correct: 2,
    explanation: "The 8086 established the x86 line that continues to power many PCs today.",
  },
  {
    category: "MORE THAN ONE CORE",
    question: "What does a dual-core processor have that a single-core processor does not?",
    answers: ["Two separate processing cores", "Twice the clock speed", "Two graphics cards", "Two instruction sets"],
    correct: 0,
    explanation: "Each core can execute its own stream of instructions, enabling more parallel work.",
  },
  {
    category: "A DIFFERENT APPROACH",
    question: "What is a key design idea behind RISC processors?",
    answers: ["Use a smaller, simpler set of instructions", "Use only analog circuits", "Avoid registers", "Run every instruction in one clock cycle"],
    correct: 0,
    explanation: "RISC designs favor a reduced set of simpler instructions, rather than complex operations.",
  },
  {
    category: "POCKET-SIZED COMPUTING",
    question: "Why did ARM processors become especially popular in phones and other mobile devices?",
    answers: ["They were designed to be power-efficient", "They need external cooling", "They only run one app at a time", "They use vacuum tubes"],
    correct: 0,
    explanation: "ARM's efficient designs made strong performance possible within tight battery budgets.",
  },
  {
    category: "CHANGING THE SILICON",
    question: "What does the move from 32-bit to 64-bit CPUs primarily expand?",
    answers: ["The color depth of a display", "The size of the addressable memory space", "The number of USB ports", "The physical size of the chip"],
    correct: 1,
    explanation: "A 64-bit address space allows a processor to address far more memory than a 32-bit one.",
  },
  {
    category: "TODAY & TOMORROW",
    question: "Why do modern CPUs often combine performance cores with efficiency cores?",
    answers: ["To balance demanding work with lower-power tasks", "To make every program use more electricity", "To replace all computer memory", "To remove the need for an operating system"],
    correct: 0,
    explanation: "A hybrid design can use fast cores for heavy work and efficient cores for lighter tasks.",
  },
];

const questionCount = document.querySelector("#question-count");
const questionText = document.querySelector("#question-text");
const questionCategory = document.querySelector("#question-category");
const answerList = document.querySelector("#answer-list");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#next-button");
const progressTrack = document.querySelector(".progress-track");
const progressFill = document.querySelector(".progress-fill");
const quizContent = document.querySelector("#quiz-content");
const resultView = document.querySelector("#result-view");
const resultScore = document.querySelector("#result-score");
const resultTitle = document.querySelector("#result-title");
const resultCopy = document.querySelector("#result-copy");
const restartButton = document.querySelector("#restart-button");

let currentQuestion = 0;
let score = 0;
let answered = false;

function renderQuestion() {
  const question = questions[currentQuestion];
  const questionNumber = currentQuestion + 1;

  answered = false;
  questionCount.innerHTML = `${String(questionNumber).padStart(2, "0")} <span>/ ${String(questions.length).padStart(2, "0")}</span>`;
  questionCategory.textContent = question.category;
  questionText.textContent = question.question;
  feedback.textContent = "";
  feedback.classList.remove("is-incorrect");
  nextButton.disabled = true;
  nextButton.querySelector("span").textContent =
    questionNumber === questions.length ? "See your score" : "Next question";
  progressFill.style.width = `${(currentQuestion / questions.length) * 100}%`;
  progressTrack.setAttribute("aria-valuenow", String(currentQuestion));
  answerList.replaceChildren();

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.innerHTML = `<span class="answer-key">${String.fromCharCode(65 + index)}</span><span></span>`;
    button.lastElementChild.textContent = answer;
    button.addEventListener("click", () => selectAnswer(index));
    answerList.append(button);
  });
}

function selectAnswer(selectedIndex) {
  if (answered) return;

  answered = true;
  const question = questions[currentQuestion];
  const isCorrect = selectedIndex === question.correct;
  const buttons = answerList.querySelectorAll(".answer-button");

  if (isCorrect) {
    score += 1;
    feedback.textContent = `That's right. ${question.explanation}`;
  } else {
    feedback.textContent = `Not quite. ${question.explanation}`;
    feedback.classList.add("is-incorrect");
  }

  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === question.correct) button.classList.add("is-correct");
    else if (index === selectedIndex) button.classList.add("is-incorrect");
  });

  nextButton.disabled = false;
  progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  progressTrack.setAttribute("aria-valuenow", String(currentQuestion + 1));
}

function showResults() {
  quizContent.hidden = true;
  resultView.hidden = false;
  questionCount.textContent = "DONE";
  const percentage = Math.round((score / questions.length) * 100);
  resultScore.textContent = `${String(score).padStart(2, "0")} / ${questions.length}`;

  if (percentage === 100) {
    resultTitle.textContent = "Silicon historian.";
    resultCopy.textContent = "A perfect run. You know the milestones that turned processors into the engine of modern life.";
  } else if (percentage >= 60) {
    resultTitle.textContent = "You know your chips.";
    resultCopy.textContent = "Solid work. You have the key chapters down — there are always a few more bits to uncover.";
  } else {
    resultTitle.textContent = "Every expert starts somewhere.";
    resultCopy.textContent = "The story of the CPU is a long one. Take another lap and see how many more milestones stick.";
  }
}

nextButton.addEventListener("click", () => {
  if (!answered) return;
  currentQuestion += 1;
  if (currentQuestion === questions.length) showResults();
  else renderQuestion();
});

restartButton.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  quizContent.hidden = false;
  resultView.hidden = true;
  renderQuestion();
});

renderQuestion();
