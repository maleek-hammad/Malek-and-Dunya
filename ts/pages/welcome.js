import { questions, QuestionStatus } from "../db/questions.db.js";
const joinButton = document.getElementById("joinExamButton");
const welcomePage = document.getElementById("welcomePage");
const examPage = document.getElementById("examPage");
const cameraWrap = document.getElementById("camera-wrap");
const cameraVideo = document.getElementById("cameraVideo");
let timerText = document.getElementById("timeText");
let studentName = document.getElementById("studentName");
let reaper = document.getElementById("reaper");
let fill = document.getElementById("fill");
// let quesType = document.getElementById("question-type") as HTMLElement;
let nextQuestion = document.getElementById("nextQuestion");
let prevQuestion = document.getElementById("prevQuestion");
let currentNum = document.getElementById("currentNum");
let quesText = document.getElementById("questionText");
// let quesNum = document.getElementById("question-fill") as HTMLElement;
// console.log(quesNum);
let quesAnswers = document.getElementById("answers");
let progressFill = document.getElementById("progressFill");
let progressPercent = document.getElementById("progressPercent");
let answeredCount = document.getElementById("answeredCount");
let answeredProgress = document.getElementById("answeredProgress");
let navigatorButtons = document.querySelectorAll(".question-num");
let markBtn = document.getElementById("markBtn");
async function fullScreen() {
    if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
    }
}
async function permisionCamera() {
    const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
    });
    return stream;
}
async function openCamera() {
    const permision = await permisionCamera();
    cameraVideo.srcObject = permision;
}
function formatTime(totalSeconds) {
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
        let string = formatTime(timeToFormat);
        timerText.innerText = string;
        if (timeToFormat == 0) {
            clearInterval(malek);
        }
    }, 1000);
}
joinButton.addEventListener("click", async (e) => {
    e.preventDefault();
    try {
        await fullScreen();
        await openCamera();
        welcomePage.hidden = true;
        examPage.hidden = false;
        logicTimer();
    }
    catch (error) {
        console.log("Fullscreen Error:", error);
    }
});
// dynamic name
studentName.innerText = JSON.parse(sessionStorage.getItem("currentUser") || "[]").fullName;
// logic of question
let indexQues = 0;
let questionCopy = [...questions];
// saved answers (question index => answer index)
let selectedAnswers = [];
function updateButtons() {
    prevQuestion.classList.toggle("btn-disabled", indexQues === 0);
    nextQuestion.classList.toggle("btn-disabled", indexQues === questionCopy.length - 1);
}
function displayProgress(index) {
    let quesProgressPer = (index / 10) * 100;
    progressPercent.innerText = `${Math.floor(quesProgressPer)}%`;
    progressFill.style.width = `${quesProgressPer}%`;
}
function questionsDisplay() {
    for (let i = questionCopy.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let temp = questionCopy[i];
        questionCopy[i] = questionCopy[j];
        questionCopy[j] = temp;
    }
    currentNum.innerText = `${indexQues + 1}`;
    quesText.innerText = questionCopy[indexQues].ques;
    displayAnswers(questionCopy[indexQues].answers, indexQues);
    displayProgress(indexQues + 1);
    updateButtons();
    navigatorNum();
    nextQuestion.addEventListener("click", () => {
        if (questionCopy[indexQues].status === QuestionStatus.initial) {
            questionCopy[indexQues].status = QuestionStatus.NotAnswered;
        }
        indexQues++;
        currentNum.innerText = `${indexQues + 1}`;
        quesText.innerText = questionCopy[indexQues].ques;
        displayAnswers(questionCopy[indexQues].answers, indexQues);
        displayProgress(indexQues + 1);
        updateButtons();
        navigatorNum();
    });
    prevQuestion.addEventListener("click", () => {
        if (indexQues > 0) {
            if (questionCopy[indexQues].status === QuestionStatus.initial) {
                questionCopy[indexQues].status = QuestionStatus.NotAnswered;
            }
            indexQues--;
            currentNum.innerText = `${indexQues + 1}`;
            quesText.innerText = questionCopy[indexQues].ques;
            displayAnswers(questionCopy[indexQues].answers, indexQues);
            displayProgress(indexQues + 1);
            updateButtons();
            navigatorNum();
        }
    });
}
markBtn.addEventListener("click", () => {
    if (questionCopy[indexQues].status == QuestionStatus.Marked) {
        questionCopy[indexQues].status =
            selectedAnswers[indexQues] === undefined
                ? QuestionStatus.initial
                : QuestionStatus.Answered;
    }
    else {
        questionCopy[indexQues].status = QuestionStatus.Marked;
    }
    navigatorNum();
});
questionsDisplay();
// answer
function displayAnswers(arr, numOfQuestion) {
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
            selectedAnswers[numOfQuestion] = index;
            if (questionCopy[numOfQuestion].status !== QuestionStatus.Marked) {
                questionCopy[numOfQuestion].status = QuestionStatus.Answered;
            }
            navigatorNum();
        });
    });
}
//navigator
function navigatorNum() {
    navigatorButtons.forEach((button, index) => {
        button.classList.remove("initial", "active", "answered", "marked", "needs-review");
        button.classList.add(questionCopy[index].status);
        if (index === indexQues) {
            button.classList.add("active");
        }
    });
    markBtn.classList.toggle("active", questionCopy[indexQues].status === QuestionStatus.Marked);
    let count = selectedAnswers.filter((ans) => ans !== undefined).length;
    answeredCount.innerText = `${count}`;
    answeredProgress.style.width = `${(count / questionCopy.length) * 100}%`;
}
//calculator
const calcDisplay = document.getElementById("calcDisplay");
const calcKeys = document.querySelector(".calc-keys");
const calcBtn = document.getElementById("calcBtn");
const calculator = document.getElementById("calculator");
let calcCurrent = "0";
let calcPrevious = "";
let calcOperator = "";
let calcShouldReset = false;
function renderCalculator() {
    calcDisplay.textContent = calcCurrent;
}
function calculate() {
    const first = Number(calcPrevious);
    const second = Number(calcCurrent);
    let result = second;
    if (calcOperator === "+")
        result = first + second;
    if (calcOperator === "−")
        result = first - second;
    if (calcOperator === "×")
        result = first * second;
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
calcKeys.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-calc]");
    if (!button)
        return;
    const action = button.dataset.calc;
    const value = button.dataset.value ?? "";
    if (action === "clear") {
        calcCurrent = "0";
        calcPrevious = "";
        calcOperator = "";
        calcShouldReset = false;
    }
    else if (action === "back") {
        calcCurrent = calcCurrent.length > 1 ? calcCurrent.slice(0, -1) : "0";
    }
    else if (action === "digit") {
        if (calcCurrent === "Error" || calcShouldReset) {
            calcCurrent = value;
            calcShouldReset = false;
        }
        else {
            calcCurrent = calcCurrent === "0" ? value : calcCurrent + value;
        }
    }
    else if (action === "decimal") {
        if (calcShouldReset || calcCurrent === "Error") {
            calcCurrent = "0";
            calcShouldReset = false;
        }
        if (!calcCurrent.includes(".")) {
            calcCurrent += ".";
        }
    }
    else if (action === "sign") {
        if (calcCurrent !== "0" && calcCurrent !== "Error") {
            calcCurrent = String(Number(calcCurrent) * -1);
        }
    }
    else if (action === "operator") {
        if (calcCurrent === "Error")
            return;
        if (calcPrevious && calcOperator && !calcShouldReset) {
            calculate();
        }
        calcPrevious = calcCurrent;
        calcOperator = value;
        calcShouldReset = true;
    }
    else if (action === "equals") {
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
//submit
