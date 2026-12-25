import { questions, QuestionStatus } from "../db/questions.db.js";

const joinButton = document.getElementById("joinExamButton") as HTMLElement;
const welcomePage = document.getElementById("welcomePage") as HTMLElement;
const examPage = document.getElementById("examPage") as HTMLElement;
const cameraWrap = document.getElementById("camera-wrap") as HTMLElement;
const cameraVideo = document.getElementById("cameraVideo") as HTMLVideoElement;

let timerText = document.getElementById("timeText") as HTMLElement;
let studentName = document.getElementById("studentName") as HTMLElement;
let reaper = document.getElementById("reaper") as HTMLElement;
let fill = document.getElementById("fill") as HTMLElement;

let nextQuestion = document.getElementById("nextQuestion") as HTMLButtonElement;
let prevQuestion = document.getElementById("prevQuestion") as HTMLButtonElement;
let currentNum = document.getElementById("currentNum") as HTMLElement;

let quesText = document.getElementById("questionText") as HTMLElement;
let quesAnswers = document.getElementById("answers") as HTMLElement;

let progressFill = document.getElementById("progressFill") as HTMLElement;
let progressPercent = document.getElementById("progressPercent") as HTMLElement;

let answeredCount = document.getElementById("answeredCount") as HTMLElement;
let answeredProgress = document.getElementById(
  "answeredProgress",
) as HTMLElement;

let navigatorButtons = document.querySelectorAll(
  ".question-num",
) as NodeListOf<HTMLButtonElement>;

let markBtn = document.getElementById("markBtn") as HTMLButtonElement;
let questionNums = document.querySelectorAll(".question-num");

// =========================
// FULLSCREEN & CAMERA
// =========================

async function fullScreen() {
  if (!document.fullscreenElement) {
    await document.documentElement.requestFullscreen();
  }
}

async function permisionCamera(): Promise<MediaStream> {
  const stream = await navigator.mediaDevices.getUserMedia({
    video: true,
    audio: false,
  });

  return stream;
}

async function openCamera(): Promise<void> {
  const permission = await permisionCamera();
  cameraVideo.srcObject = permission;
}

// =========================
// handel غsh
// =========================

function handelغsh() {
  window.addEventListener("contextmenu", (e) => {
    e.preventDefault();
  });

  window.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();

    // Ctrl shortcuts
    if (e.ctrlKey && ["c", "v", "x", "a", "u", "s", "p"].includes(key)) {
      e.preventDefault();
    }

    // Ctrl + Shift shortcuts
    if (e.ctrlKey && e.shiftKey && ["i", "j", "c"].includes(key)) {
      e.preventDefault();
    }

    // F12 - Developer Tools
    if (e.key === "F12") {
      e.preventDefault();
    }

    // Alt + Left / Right navigation
    if (e.altKey && ["arrowleft", "arrowright"].includes(key)) {
      e.preventDefault();
    }
    // Alt + Left / Right navigation
    if (e.altKey && e.key ==="ab") {
      e.preventDefault();
    }
  });
  
}

handelغsh()









// =========================
// TIMER
// =========================

function formatTime(totalSeconds: number) {
  let min = Math.floor(totalSeconds / 60);
  let sec = totalSeconds % 60;

  let formattedMin = String(min).padStart(2, "0");
  let formattedSec = String(sec).padStart(2, "0");

  return `${formattedMin}:${formattedSec}`;
}

function logicTimer() {
  let totalTime = 20 * 60;
  let timeToFormat = totalTime;

  timerText.innerText = formatTime(timeToFormat);

  let malek = setInterval(() => {
    timeToFormat--;

    let progress = ((totalTime - timeToFormat) / totalTime) * 100;

    fill.style.width = `${progress}%`;
    reaper.style.left = `${progress}%`;

    timerText.innerText = formatTime(timeToFormat);

    if (timeToFormat <= 0) {
      clearInterval(malek);
    }
  }, 1000);
}

// =========================
// JOIN EXAM
// =========================

joinButton.addEventListener("click", async (e) => {
  e.preventDefault();

  try {
    await fullScreen();
    await openCamera();

    welcomePage.hidden = true;
    examPage.hidden = false;

    logicTimer();
  } catch (error) {
    console.log("Fullscreen / Camera Error:", error);
  }
});

// =========================
// DYNAMIC STUDENT NAME
// =========================

const currentUser = JSON.parse(sessionStorage.getItem("currentUser") || "{}");

studentName.innerText = currentUser.fullName || "Student";

// =========================
// QUESTIONS
// =========================

let indexQues = 0;

let questionCopy = [...questions];

// Shuffle questions once
for (let i = questionCopy.length - 1; i > 0; i--) {
  let j = Math.floor(Math.random() * (i + 1));

  let temp = questionCopy[i];

  questionCopy[i] = questionCopy[j]!;
  questionCopy[j] = temp!;
}

// =========================
// SAVE & RESTORE ANSWERS
// =========================

interface UserAnswer {
  [key: number]: number;
}

// Restore saved answers from sessionStorage
let selectedAnswers: UserAnswer = JSON.parse(
  sessionStorage.getItem("answers") || "{}",
);

// =========================
// UPDATE BUTTONS
// =========================

function updateButtons() {
  prevQuestion.classList.toggle("btn-disabled", indexQues === 0);

  nextQuestion.classList.toggle(
    "btn-disabled",
    indexQues === questionCopy.length - 1,
  );
}

// =========================
// DISPLAY PROGRESS
// =========================

function displayProgress(index: number) {
  let quesProgressPer = (index / questionCopy.length) * 100;

  progressPercent.innerText = `${Math.floor(quesProgressPer)}%`;

  progressFill.style.width = `${quesProgressPer}%`;
}

// =========================
// DISPLAY CURRENT QUESTION
// =========================

function displayCurrentQuestion() {
  let currentQuestion = questionCopy[indexQues]!;

  currentNum.innerText = `${indexQues + 1}`;

  quesText.innerText = currentQuestion.ques;

  displayAnswers(currentQuestion.answers, currentQuestion.number);

  displayProgress(indexQues + 1);

  updateButtons();

  navigatorNum();
}

// =========================
// QUESTIONS NAVIGATION
// =========================

function questionsDisplay() {
  // Display first question
  displayCurrentQuestion();

  // Next question
  nextQuestion.addEventListener("click", () => {
    if (indexQues >= questionCopy.length - 1) {
      return;
    }

    if (questionCopy[indexQues]!.status === QuestionStatus.initial) {
      questionCopy[indexQues]!.status = QuestionStatus.NotAnswered;
    }

    indexQues++;

    displayCurrentQuestion();
  });

  // Previous question
  prevQuestion.addEventListener("click", () => {
    if (indexQues <= 0) {
      return;
    }

    if (questionCopy[indexQues]!.status === QuestionStatus.initial) {
      questionCopy[indexQues]!.status = QuestionStatus.NotAnswered;
    }

    indexQues--;

    displayCurrentQuestion();
  });
}

// =========================
// MARK QUESTION
// =========================

markBtn.addEventListener("click", () => {
  let currentQuestion = questionCopy[indexQues]!;

  if (currentQuestion.status === QuestionStatus.Marked) {
    currentQuestion.status =
      selectedAnswers[currentQuestion.number] === undefined
        ? QuestionStatus.initial
        : QuestionStatus.Answered;
  } else {
    currentQuestion.status = QuestionStatus.Marked;
  }

  navigatorNum();
});

// =========================
// DISPLAY ANSWERS
// =========================

function displayAnswers(arr: string[], numOfQuestion: number) {
  quesAnswers.innerText = "";
  
  arr.forEach((ans, index) => {
    let label = document.createElement("label");
    
    let input = document.createElement("input");

    input.setAttribute("type", "radio");

    input.setAttribute("value", `${index}`);

    input.setAttribute("name", `ques${numOfQuestion}`);

    // Restore previously selected answer
    input.checked = selectedAnswers[numOfQuestion] === index;

    label.appendChild(input);

    label.appendChild(document.createTextNode(ans));

    quesAnswers.appendChild(label);

    // Save answer when selected
    input.addEventListener("change", () => {
      let currentQuestion = questionCopy[indexQues]!;

      selectedAnswers[numOfQuestion] = index;

      // Save answers in sessionStorage
      sessionStorage.setItem("answers", JSON.stringify(selectedAnswers));

      // Update question status
      if (currentQuestion.status !== QuestionStatus.Marked) {
        currentQuestion.status = QuestionStatus.Answered;
      }

      navigatorNum();
    });
  });
}


// =========================
// count point
// =========================
let points = 0;

function countPoints(obj: UserAnswer) {
  points = 0;
  
  Object.entries(obj).forEach(([questionNumber, answerIndex]) => {
    let question = questionCopy.find(
      (q) => q.number === Number(questionNumber),
    );
    
    if (question?.correctAnswer === answerIndex) {
      points++;
    }
  });
  
  return points;
}


// =========================
// goto result
// =========================

function gotoHell() {
    window.location.replace('./result')
    let totalScore = countPoints(selectedAnswers) 
}






// =========================
// QUESTION NAVIGATOR
// =========================

function navigatorNum() {
  navigatorButtons.forEach((button, index) => {
    button.classList.remove(
      "initial",
      "active",
      "answered",
      "marked",
      "needs-review",
    );

    button.classList.add(questionCopy[index]!.status);

    if (index === indexQues) {
      button.classList.add("active");
    }
  });

  // Mark button state
  markBtn.classList.toggle(
    "active",
    questionCopy[indexQues]!.status === QuestionStatus.Marked,
  );

  // Count answered questions
  let count = Object.keys(selectedAnswers).length;

  answeredCount.innerText = `${count}`;

  answeredProgress.style.width = `${(count / questionCopy.length) * 100}%`;
}
function gotoQuestion() {
  questionNums.forEach((button, index) => {
    button.addEventListener("click", () => {

      indexQues = index;

      displayCurrentQuestion();
    });
  });
}

gotoQuestion();

// Start questions
questionsDisplay();

// =========================
// CALCULATOR
// =========================

const calcDisplay = document.getElementById("calcDisplay") as HTMLOutputElement;

const calcKeys = document.querySelector(".calc-keys") as HTMLDivElement;

const calcBtn = document.getElementById("calcBtn") as HTMLButtonElement;

const calculator = document.getElementById("calculator") as HTMLElement;

let calcCurrent = "0";
let calcPrevious = "";
let calcOperator = "";
let calcShouldReset = false;

// Display calculator value
function renderCalculator(): void {
  calcDisplay.textContent = calcCurrent;
}

// Calculate result
function calculate(): void {
  const first = Number(calcPrevious);
  const second = Number(calcCurrent);

  let result = second;

  if (calcOperator === "+") {
    result = first + second;
  }

  if (calcOperator === "−") {
    result = first - second;
  }

  if (calcOperator === "×") {
    result = first * second;
  }

  if (calcOperator === "÷") {
    result = second === 0 ? NaN : first / second;
  }

  calcCurrent = Number.isFinite(result)
    ? String(Number(result.toPrecision(10)))
    : "Error";

  calcPrevious = "";
  calcOperator = "";
  calcShouldReset = true;

  renderCalculator();
}

// Calculator buttons
calcKeys.addEventListener("click", (event: MouseEvent) => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>(
    "button[data-calc]",
  );

  if (!button) return;

  const action = button.dataset.calc;
  const value = button.dataset.value ?? "";

  if (action === "clear") {
    calcCurrent = "0";
    calcPrevious = "";
    calcOperator = "";
    calcShouldReset = false;
  } else if (action === "back") {
    calcCurrent = calcCurrent.length > 1 ? calcCurrent.slice(0, -1) : "0";
  } else if (action === "digit") {
    if (calcCurrent === "Error" || calcShouldReset) {
      calcCurrent = value;
      calcShouldReset = false;
    } else {
      calcCurrent = calcCurrent === "0" ? value : calcCurrent + value;
    }
  } else if (action === "decimal") {
    if (calcShouldReset || calcCurrent === "Error") {
      calcCurrent = "0";
      calcShouldReset = false;
    }

    if (!calcCurrent.includes(".")) {
      calcCurrent += ".";
    }
  } else if (action === "sign") {
    if (calcCurrent !== "0" && calcCurrent !== "Error") {
      calcCurrent = String(Number(calcCurrent) * -1);
    }
  } else if (action === "operator") {
    if (calcCurrent === "Error") return;

    if (calcPrevious && calcOperator && !calcShouldReset) {
      calculate();
    }

    calcPrevious = calcCurrent;
    calcOperator = value;
    calcShouldReset = true;
  } else if (action === "equals") {
    if (calcPrevious && calcOperator) {
      calculate();
    }
  }

  renderCalculator();
});

// Show / hide calculator
calcBtn.addEventListener("click", () => {
  const collapsed = calculator.classList.toggle("collapsed");

  calcBtn.setAttribute("aria-expanded", String(!collapsed));
});


