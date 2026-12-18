// const examTimer = document.getElementById("examTimer") as HTMLDivElement;
// const timeText = document.getElementById("timeText") as HTMLSpanElement;
// const fill = document.getElementById("fill") as HTMLDivElement;
// const reaper = document.getElementById("reaper") as HTMLDivElement;

// const cameraVideo = document.getElementById("cameraVideo") as HTMLVideoElement;
// const cameraPlaceholder = document.getElementById(
//   "cameraPlaceholder",
// ) as HTMLDivElement;
// const cameraState = document.getElementById("cameraState") as HTMLSpanElement;
// const cameraStatusText = document.getElementById(
//   "cameraStatusText",
// ) as HTMLElement;

// const questionNums = document.getElementById("questionNums") as HTMLDivElement;
// const currentNum = document.getElementById("currentNum") as HTMLSpanElement;
// const totalNum = document.getElementById("totalNum") as HTMLSpanElement;
// const progressFill = document.getElementById("progressFill") as HTMLDivElement;
// const progressPercent = document.getElementById(
//   "progressPercent",
// ) as HTMLSpanElement;
// const answeredCount = document.getElementById("answeredCount") as HTMLElement;
// const answeredProgress = document.getElementById(
//   "answeredProgress",
// ) as HTMLSpanElement;
// const answersContainer = document.getElementById("answers") as HTMLDivElement;
// const markBtn = document.getElementById("markBtn") as HTMLButtonElement;
// const prevQuestion = document.getElementById(
//   "prevQuestion",
// ) as HTMLButtonElement;
// const nextQuestion = document.getElementById(
//   "nextQuestion",
// ) as HTMLButtonElement;
// const submitBtn = document.getElementById("submitBtn") as HTMLButtonElement;

// const examDuration = 2* 60;
// const totalQuestions = 20;

// let timer: number | undefined;
// let startTime = 0;
// let currentQuestion = 1;
// let examStarted = true;
// let examSubmitted = false;

// const userAnswers: Record<number, string> = {};
// const markedQuestions = new Set<number>();
// const visitedQuestions = new Set<number>([1]);

// // Timer
// function startTimer(): void {
//   startTime = Date.now();

//   timer = window.setInterval(() => {
//     const elapsedTime = (Date.now() - startTime) / 1000;
//     const remainingTime = Math.max(0, examDuration - elapsedTime);

//     const hours = Math.floor(remainingTime / 3600);
//     const minutes = Math.floor((remainingTime % 3600) / 60);
//     const seconds = Math.floor(remainingTime % 60);

//     timeText.textContent =
//       `${String(hours).padStart(2, "0")}:` +
//       `${String(minutes).padStart(2, "0")}:` +
//       `${String(seconds).padStart(2, "0")}`;

//     const progress = Math.min(elapsedTime / examDuration, 1) * 100;

//     fill.style.width = `${progress}%`;
//     reaper.style.left = `${progress}%`;

//     if (remainingTime <= 300 && remainingTime > 0) {
//       examTimer.classList.add("danger");
//     }

//     if (remainingTime <= 0) {
//       stopTimer();
//       finishExam();
//     }
//   }, 250);
// }

// function stopTimer(): void {
//   if (timer !== undefined) {
//     clearInterval(timer);
//     timer = undefined;
//   }
// }

// // Camera
// async function startCamera(): Promise<boolean> {
//   if (!navigator.mediaDevices?.getUserMedia) {
//     setCameraState(
//       "Unavailable",
//       "Camera requires HTTPS or localhost.",
//       "error",
//     );

//     return false;
//   }

//   try {
//     const stream = await navigator.mediaDevices.getUserMedia({
//       video: { facingMode: "user" },
//       audio: false,
//     });

//     cameraVideo.srcObject = stream;

//     cameraPlaceholder.classList.add("hidden");

//     setCameraState("Active", "Camera is active", "active");

//     return true;
//   } catch {
//     setCameraState(
//       "Blocked",
//       "Camera permission was not granted",
//       "error",
//     );

//     cameraPlaceholder.classList.remove("hidden");

//     const placeholderText = cameraPlaceholder.querySelector("small");

//     if (placeholderText) {
//       placeholderText.textContent = "Camera access is unavailable";
//     }

//     return false;
//   }
// }

// function setCameraState(
//   label: string,
//   message: string,
//   state: string,
// ): void {
//   cameraState.classList.remove("active", "error");

//   if (state !== "pending") {
//     cameraState.classList.add(state);
//   }

//   cameraState.innerHTML = `<i></i> ${label}`;
//   cameraStatusText.textContent = message;
// }

// // Save the selected answer before moving away from the current question.
// function saveCurrentAnswer(): void {
//   const selected = answersContainer.querySelector<HTMLInputElement>(
//     'input[name="answer"]:checked',
//   );

//   if (selected) {
//     userAnswers[currentQuestion] = selected.value;
//   } else {
//     delete userAnswers[currentQuestion];
//   }
// }

// function updateQuestionUI(): void {
//   currentNum.textContent = String(currentQuestion);
//   totalNum.textContent = String(totalQuestions);

//   const progress = (currentQuestion / totalQuestions) * 100;

//   progressFill.style.width = `${progress}%`;
//   progressPercent.textContent = `${Math.round(progress)}%`;

//   const selectedAnswer = userAnswers[currentQuestion];

//   answersContainer
//     .querySelectorAll<HTMLInputElement>('input[name="answer"]')
//     .forEach((input) => {
//       input.checked = input.value === selectedAnswer;
//     });

//   markBtn.classList.toggle(
//     "active",
//     markedQuestions.has(currentQuestion),
//   );

//   markBtn.querySelector("span")!.textContent = markedQuestions.has(
//     currentQuestion,
//   )
//     ? "Marked for review"
//     : "Mark for review";

//   prevQuestion.disabled = currentQuestion === 1;
//   nextQuestion.disabled = currentQuestion === totalQuestions;

//   updateNavigator();
// }

// function updateNavigator(): void {
//   const buttons =
//     questionNums.querySelectorAll<HTMLButtonElement>(".question-num");

//   buttons.forEach((button) => {
//     const number = Number(button.dataset.question);

//     button.classList.toggle("active", number === currentQuestion);
//     button.classList.toggle("answered", Boolean(userAnswers[number]));
//     button.classList.toggle("marked", markedQuestions.has(number));

//     button.classList.toggle(
//       "needs-review",
//       visitedQuestions.has(number) &&
//         !userAnswers[number] &&
//         !markedQuestions.has(number),
//     );

//     button.setAttribute(
//       "aria-current",
//       number === currentQuestion ? "step" : "false",
//     );
//   });

//   const answered = Object.keys(userAnswers).length;

//   answeredCount.textContent = String(answered);

//   answeredProgress.style.width =
//     `${(answered / totalQuestions) * 100}%`;
// }

// function goToQuestion(questionNumber: number): void {
//   if (!examStarted || examSubmitted) return;

//   saveCurrentAnswer();

//   currentQuestion = Math.min(
//     Math.max(questionNumber, 1),
//     totalQuestions,
//   );

//   visitedQuestions.add(currentQuestion);

//   updateQuestionUI();
// }

// // Answer selection
// answersContainer.addEventListener("change", () => {
//   if (!examStarted || examSubmitted) return;

//   saveCurrentAnswer();
//   updateNavigator();
// });

// // Question navigator
// questionNums.addEventListener("click", (event: MouseEvent) => {
//   const button = (event.target as HTMLElement).closest<HTMLButtonElement>(
//     ".question-num",
//   );

//   if (!button) return;

//   goToQuestion(Number(button.dataset.question));
// });

// // Previous question
// prevQuestion.addEventListener("click", () => {
//   goToQuestion(currentQuestion - 1);
// });

// // Next question
// nextQuestion.addEventListener("click", () => {
//   goToQuestion(currentQuestion + 1);
// });

// // Mark for review
// markBtn.addEventListener("click", () => {
//   if (!examStarted || examSubmitted) return;

//   if (markedQuestions.has(currentQuestion)) {
//     markedQuestions.delete(currentQuestion);
//   } else {
//     markedQuestions.add(currentQuestion);
//   }

//   updateQuestionUI();
// });

// // Calculator
// const calcDisplay = document.getElementById("calcDisplay") as HTMLOutputElement;
// const calcKeys = document.querySelector(".calc-keys") as HTMLDivElement;
// const calcBtn = document.getElementById("calcBtn") as HTMLButtonElement;
// const calculator = document.getElementById("calculator") as HTMLElement;

// let calcCurrent = "0";
// let calcPrevious = "";
// let calcOperator = "";
// let calcShouldReset = false;

// function renderCalculator(): void {
//   calcDisplay.textContent = calcCurrent;
// }

// function calculate(): void {
//   const first = Number(calcPrevious);
//   const second = Number(calcCurrent);

//   let result = second;

//   if (calcOperator === "+") result = first + second;
//   if (calcOperator === "−") result = first - second;
//   if (calcOperator === "×") result = first * second;

//   if (calcOperator === "÷") {
//     result = second === 0 ? NaN : first / second;
//   }

//   calcCurrent = Number.isFinite(result)
//     ? String(Number(result.toPrecision(10)))
//     : "Error";

//   calcPrevious = "";
//   calcOperator = "";
//   calcShouldReset = true;

//   renderCalculator();
// }

// calcKeys.addEventListener("click", (event: MouseEvent) => {
//   const button = (event.target as HTMLElement).closest<HTMLButtonElement>(
//     "button[data-calc]",
//   );

//   if (!button) return;

//   const action = button.dataset.calc;
//   const value = button.dataset.value ?? "";

//   if (action === "clear") {
//     calcCurrent = "0";
//     calcPrevious = "";
//     calcOperator = "";
//     calcShouldReset = false;

//   } else if (action === "back") {
//     calcCurrent =
//       calcCurrent.length > 1
//         ? calcCurrent.slice(0, -1)
//         : "0";

//   } else if (action === "digit") {
//     if (calcCurrent === "Error" || calcShouldReset) {
//       calcCurrent = value;
//       calcShouldReset = false;
//     } else {
//       calcCurrent =
//         calcCurrent === "0"
//           ? value
//           : calcCurrent + value;
//     }

//   } else if (action === "decimal") {
//     if (calcShouldReset || calcCurrent === "Error") {
//       calcCurrent = "0";
//       calcShouldReset = false;
//     }

//     if (!calcCurrent.includes(".")) {
//       calcCurrent += ".";
//     }

//   } else if (action === "sign") {
//     if (calcCurrent !== "0" && calcCurrent !== "Error") {
//       calcCurrent = String(Number(calcCurrent) * -1);
//     }

//   } else if (action === "operator") {
//     if (calcCurrent === "Error") return;

//     if (calcPrevious && calcOperator && !calcShouldReset) {
//       calculate();
//     }

//     calcPrevious = calcCurrent;
//     calcOperator = value;
//     calcShouldReset = true;

//   } else if (action === "equals") {
//     if (calcPrevious && calcOperator) {
//       calculate();
//     }
//   }

//   renderCalculator();
// });

// // Calculator toggle
// calcBtn.addEventListener("click", () => {
//   const collapsed = calculator.classList.toggle("collapsed");

//   calcBtn.setAttribute("aria-expanded", String(!collapsed));
// });

// // Prevent keyboard input and keyboard shortcuts inside the exam page.
// document.addEventListener(
//   "keydown",
//   (event: KeyboardEvent) => {
//     if (!examStarted || examSubmitted) return;

//     event.preventDefault();
//     event.stopPropagation();
//   },
//   true,
// );

// // Prevent right-click context menu.
// document.addEventListener(
//   "contextmenu",
//   (event: MouseEvent) => {
//     if (!examStarted || examSubmitted) return;

//     event.preventDefault();
//     event.stopPropagation();
//   },
//   true,
// );

// // Submit exam
// function finishExam(): void {
//   if (examSubmitted) return;

//   saveCurrentAnswer();

//   examSubmitted = true;
//   stopTimer();

//   const answered = Object.keys(userAnswers).length;

//   window.alert(
//     `Exam finished. You answered ${answered} out of ${totalQuestions} questions.`,
//   );
// }

// submitBtn.addEventListener("click", () => {
//   if (!examStarted || examSubmitted) return;

//   saveCurrentAnswer();

//   const unanswered =
//     totalQuestions - Object.keys(userAnswers).length;

//   const message =
//     unanswered > 0
//       ? `You still have ${unanswered} unanswered question(s). Are you sure you want to submit?`
//       : "Are you sure you want to submit your exam?";

//   if (window.confirm(message)) {
//     finishExam();
//   }
// });

// // Start the exam automatically when the page loads.
// updateQuestionUI();
// startTimer();
// startCamera();