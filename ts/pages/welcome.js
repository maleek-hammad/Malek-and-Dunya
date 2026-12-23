import { questions } from "../db/questions.db.js";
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
    let totalTime = 60;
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
function updateButtons() {
    prevQuestion.classList.toggle("btn-disabled", indexQues === 0);
    nextQuestion.classList.toggle("btn-disabled", indexQues === questionCopy.length - 1);
}
function displayProgress(index) {
    let quesProgressPer = index / 10 * 100;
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
    nextQuestion.addEventListener('click', () => {
        indexQues++;
        currentNum.innerText = `${indexQues + 1}`;
        quesText.innerText = questionCopy[indexQues].ques;
        displayAnswers(questionCopy[indexQues].answers, indexQues);
        displayProgress(indexQues + 1);
        updateButtons();
    });
    prevQuestion.addEventListener('click', () => {
        if (indexQues > 0) {
            indexQues--;
            currentNum.innerText = `${indexQues + 1}`;
            quesText.innerText = questionCopy[indexQues].ques;
            displayAnswers(questionCopy[indexQues].answers, indexQues);
            displayProgress(indexQues + 1);
            updateButtons();
        }
    });
}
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
        label.appendChild(input);
        label.appendChild(document.createTextNode(ans));
        quesAnswers.appendChild(label);
    });
}
