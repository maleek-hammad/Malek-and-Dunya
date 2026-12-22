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
let quesText = document.getElementById("questionText");
let quesType = document.getElementById("question-type");
let quesAnswers = document.getElementById("answers");
let questionCopy = [...questions];
for (let i = questionCopy.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    let temp = questionCopy[i];
    questionCopy[i] = questionCopy[j];
    questionCopy[j] = temp;
}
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
