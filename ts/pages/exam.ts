
const examTimer = document.getElementById("examTimer") as HTMLDivElement;
const timeText = document.getElementById("timeText") as HTMLSpanElement;
const fill = document.getElementById("fill") as HTMLDivElement;
const reaper = document.getElementById("reaper") as HTMLDivElement;

const examDuration = 60 * 60; // 1 hour

const startTime = Date.now();

const timer = setInterval(() => {

    const elapsedTime = (Date.now() - startTime) / 1000;

    const remainingTime = Math.max(0, examDuration - elapsedTime);

    // Timer display
    const hours = Math.floor(remainingTime / 3600);
    const minutes = Math.floor((remainingTime % 3600) / 60);
    const seconds = Math.floor(remainingTime % 60);

    timeText.textContent =
        `${String(hours).padStart(2, "0")}:` +
        `${String(minutes).padStart(2, "0")}:` +
        `${String(seconds).padStart(2, "0")}`;

    // Continuous movement
    const progress = Math.min(elapsedTime / examDuration, 1) * 100;

    fill.style.width = `${progress}%`;
    reaper.style.left = `${progress}%`;

    // Danger mode
    if (remainingTime <= 300 && remainingTime > 0) {
        examTimer.classList.add("danger");
    }

    // Finish exam
    if (remainingTime <= 0) {
        clearInterval(timer);
        timeText.textContent = "00:00:00";
        console.log("Exam Finished!");
    }

}, 50);
