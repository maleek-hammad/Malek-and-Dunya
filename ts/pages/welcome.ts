import { questions, QuestionStatus } from "../db/questions.db.js";
import { createExamGuard } from "./security.js";

const joinButton = document.getElementById("joinExamButton") as HTMLElement;
const welcomePage = document.getElementById("welcomePage") as HTMLElement;
const examPage = document.getElementById("examPage") as HTMLElement;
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

const currentUser = JSON.parse(sessionStorage.getItem("currentUser") || "{}");

const examFinished = sessionStorage.getItem(
  `examFinished_${currentUser.email}`,
);

const logoutBtn = document.getElementById("logout-btn") as HTMLButtonElement;

logoutBtn.addEventListener("click", () => {
  sessionStorage.clear();
  window.location.replace("./auth.html");
});
if (examFinished === "true") {
  window.location.replace("./result.html");
}

studentName.innerText = currentUser.fullName || "Student";

let timerId: number | undefined;
let isPaused = false;

const submitBtn = document.getElementById("submitBtn") as HTMLButtonElement;

const guard = createExamGuard({
  onPause: () => {
    isPaused = true;
    cameraVideo.pause();
  },
  onResume: () => {
    isPaused = false;
    cameraVideo.play();
  },
});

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

function formatTime(totalSeconds: number) {
  let min = Math.floor(totalSeconds / 60);
  let sec = totalSeconds % 60;

  let formattedMin = String(min).padStart(2, "0");
  let formattedSec = String(sec).padStart(2, "0");

  return `${formattedMin}:${formattedSec}`;
}

function logicTimer() {
  let totalTime = 10 * 60;
  let timeToFormat = totalTime;

  timerText.innerText = formatTime(timeToFormat);

  timerId = window.setInterval(() => {
    if (isPaused) return;

    timeToFormat--;

    let progress = ((totalTime - timeToFormat) / totalTime) * 100;

    fill.style.width = `${progress}%`;
    reaper.style.left = `${progress}%`;

    timerText.innerText = formatTime(timeToFormat);

    if (timeToFormat <= 0) {
      finishExam("time");
    }
  }, 1000);
}

document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement && !isExamFinished && !examPage.hidden) {
    finishExam("fullscreen");
  }
});

joinButton.addEventListener("click", async (e) => {
  e.preventDefault();

  try {
    await guard.enterFullscreen();
    await openCamera();

    welcomePage.hidden = true;
    examPage.hidden = false;

    logicTimer();
    guard.start();
  } catch (error) {
    console.log("Fullscreen / Camera Error:", error);
  }
});

let indexQues = 0;

let questionCopy = [...questions];

for (let i = questionCopy.length - 1; i > 0; i--) {
  let j = Math.floor(Math.random() * (i + 1));

  let temp = questionCopy[i];

  questionCopy[i] = questionCopy[j]!;
  questionCopy[j] = temp!;
}

interface UserAnswer {
  [key: number]: number;
}

let selectedAnswers: UserAnswer = JSON.parse(
  sessionStorage.getItem("answers") || "{}",
);

questionCopy.forEach((question) => {
  if (selectedAnswers[question.number] !== undefined) {
    question.status = QuestionStatus.Answered;
  }
});

function updateButtons() {
  prevQuestion.classList.toggle("btn-disabled", indexQues === 0);

  nextQuestion.classList.toggle(
    "btn-disabled",
    indexQues === questionCopy.length - 1,
  );
}

function displayProgress(index: number) {
  let quesProgressPer = (index / questionCopy.length) * 100;

  progressPercent.innerText = `${Math.floor(quesProgressPer)}%`;
  progressFill.style.width = `${quesProgressPer}%`;
}

function displayCurrentQuestion() {
  let currentQuestion = questionCopy[indexQues]!;

  currentNum.innerText = `${indexQues + 1}`;
  quesText.innerText = currentQuestion.ques;

  displayAnswers(currentQuestion.answers, currentQuestion.number);
  displayProgress(indexQues + 1);
  updateButtons();
  navigatorNum();
}

function questionsDisplay() {
  displayCurrentQuestion();

  nextQuestion.addEventListener("click", () => {
    if (indexQues >= questionCopy.length - 1) return;

    if (questionCopy[indexQues]!.status === QuestionStatus.initial) {
      questionCopy[indexQues]!.status = QuestionStatus.NotAnswered;
    }

    indexQues++;
    displayCurrentQuestion();
  });

  prevQuestion.addEventListener("click", () => {
    if (indexQues <= 0) return;

    if (questionCopy[indexQues]!.status === QuestionStatus.initial) {
      questionCopy[indexQues]!.status = QuestionStatus.NotAnswered;
    }

    indexQues--;
    displayCurrentQuestion();
  });
}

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

function displayAnswers(arr: string[], numOfQuestion: number) {
  quesAnswers.innerText = "";

  arr.forEach((ans, index) => {
    let label = document.createElement("label");
    let input = document.createElement("input");

    input.setAttribute("type", "radio");
    input.setAttribute("value", `${index}`);
    input.setAttribute("name", `ques${numOfQuestion}`);

    input.checked = selectedAnswers[numOfQuestion] === index;

    label.appendChild(input);
    label.appendChild(document.createTextNode(ans));

    quesAnswers.appendChild(label);

    input.addEventListener("change", () => {
      let currentQuestion = questionCopy[indexQues]!;

      selectedAnswers[numOfQuestion] = index;

      sessionStorage.setItem("answers", JSON.stringify(selectedAnswers));

      if (currentQuestion.status !== QuestionStatus.Marked) {
        currentQuestion.status = QuestionStatus.Answered;
      }

      navigatorNum();
    });
  });
}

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

let isExamFinished = false;

function finishExam(reason: string) {
  if (isExamFinished) return;

  isExamFinished = true;

  if (timerId !== undefined) {
    clearInterval(timerId);
  }

  const finalScore = countPoints(selectedAnswers);

  sessionStorage.setItem("examScore", String(finalScore));
  sessionStorage.setItem("totalQuestions", String(questionCopy.length));

  sessionStorage.setItem("finishReason", reason);

  sessionStorage.setItem(`examFinished_${currentUser.email}`, "true");

  const stream = cameraVideo.srcObject as MediaStream | null;

  if (stream) {
    stream.getTracks().forEach((track) => track.stop());
    cameraVideo.srcObject = null;
  }

  window.location.replace("./result.html");
}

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

  markBtn.classList.toggle(
    "active",
    questionCopy[indexQues]!.status === QuestionStatus.Marked,
  );

  let count = Object.keys(selectedAnswers).length;

  answeredCount.innerText = `${count}`;
  answeredProgress.style.width = `${(count / questionCopy.length) * 100}%`;
}

function gotoQuestion() {
  questionNums.forEach((button, index) => {
    button.addEventListener("click", () => {
      if (index < 0 || index >= questionCopy.length) return;

      if (questionCopy[indexQues]!.status === QuestionStatus.initial) {
        questionCopy[indexQues]!.status = QuestionStatus.NotAnswered;
      }

      indexQues = index;
      displayCurrentQuestion();
    });
  });
}

gotoQuestion();
questionsDisplay();

const calcDisplay = document.getElementById("calcDisplay") as HTMLOutputElement;
const calcKeys = document.querySelector(".calc-keys") as HTMLDivElement;
const calcBtn = document.getElementById("calcBtn") as HTMLButtonElement;
const calculator = document.getElementById("calculator") as HTMLElement;

let calcCurrent = "0";
let calcPrevious = "";
let calcOperator = "";
let calcShouldReset = false;

function renderCalculator(): void {
  calcDisplay.textContent = calcCurrent;
}

function calculate(): void {
  const first = Number(calcPrevious);
  const second = Number(calcCurrent);

  let result = second;

  if (calcOperator === "+") result = first + second;
  if (calcOperator === "−") result = first - second;
  if (calcOperator === "×") result = first * second;
  if (calcOperator === "÷") result = second === 0 ? NaN : first / second;

  calcCurrent = Number.isFinite(result)
    ? String(Number(result.toPrecision(10)))
    : "Error";

  calcPrevious = "";
  calcOperator = "";
  calcShouldReset = true;

  renderCalculator();
}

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

calcBtn.addEventListener("click", () => {
  const collapsed = calculator.classList.toggle("collapsed");

  calcBtn.setAttribute("aria-expanded", String(!collapsed));
});

submitBtn.addEventListener("click", () => {
  finishExam("submit");
});


