"use strict";
/* =========================================
   GSAP TypeScript Definitions
========================================= */
let examCameraStream = null;
/* =========================================
   Fullscreen helper
========================================= */
async function enterFullscreen() {
    if (document.fullscreenElement)
        return;
    const el = document.documentElement;
    if (el.requestFullscreen) {
        await el.requestFullscreen({ navigationUI: "hide" });
    }
    else if (el.webkitRequestFullscreen) {
        await el.webkitRequestFullscreen();
    }
    else {
        throw new Error("Fullscreen not supported");
    }
}
/* =========================================
   Navbar: Theme (lamp) + Logout + Animations
========================================= */
function initWelcomePage() {
    const root = document.documentElement;
    const lamp = document.getElementById("lamp");
    const navbar = document.getElementById("navbar");
    const logoutBtn = document.getElementById("logout-btn");
    const applyTheme = (theme) => {
        root.dataset.theme = theme;
        lamp?.setAttribute("aria-pressed", String(theme === "light"));
        try {
            localStorage.setItem("theme", theme);
        }
        catch {
            /* storage unavailable */
        }
    };
    let savedTheme = "light";
    try {
        savedTheme = localStorage.getItem("theme") === "dark" ? "dark" : "light";
    }
    catch {
        /* ignore */
    }
    applyTheme(savedTheme);
    lamp?.addEventListener("click", () => {
        lamp.classList.remove("pulled");
        void lamp.offsetWidth;
        lamp.classList.add("pulled");
        applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
    });
    window.addEventListener("scroll", () => navbar?.classList.toggle("scrolled", window.scrollY > 10), { passive: true });
    logoutBtn?.addEventListener("click", () => {
        try {
            localStorage.removeItem("token");
            sessionStorage.clear();
        }
        catch {
            /* ignore */
        }
        window.location.href = "./login.html";
    });
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const notebook = document.querySelector(".notebook");
    const cover = document.querySelector(".notebook-cover");
    const notes = gsap.utils.toArray(".sticky-note");
    const cards = gsap.utils.toArray(".exam-action");
    const sparks = gsap.utils.toArray(".paper-spark");
    const revealItems = gsap.utils.toArray(".paper-kicker, #welcome-heading, .paper-subtitle, .paper-footer");
    const noteRotations = [-5, 5, -3];
    if (notebook && cover) {
        if (prefersReducedMotion) {
            gsap.set(cover, { autoAlpha: 0 });
            gsap.set(notebook, {
                autoAlpha: 1,
                clearProps: "transform",
            });
            gsap.set([...cards, ...revealItems, ...sparks], {
                autoAlpha: 1,
                clearProps: "transform",
            });
            notes.forEach((note, i) => gsap.set(note, {
                autoAlpha: 1,
                rotation: noteRotations[i] ?? 0,
            }));
        }
        else {
            gsap.set(notebook, { autoAlpha: 0, y: 60, scale: 0.94 });
            gsap.set(cover, {
                rotationY: 0,
                transformPerspective: 1800,
                transformOrigin: "left center",
            });
            gsap.set(revealItems, { autoAlpha: 0, y: 18 });
            gsap.set(cards, { autoAlpha: 0, y: 28, scale: 0.96 });
            notes.forEach((note, i) => gsap.set(note, {
                autoAlpha: 0,
                y: 40,
                scale: 0.8,
                rotation: (noteRotations[i] ?? 0) * 2.5,
            }));
            gsap.set(sparks, { autoAlpha: 0, scale: 0.4 });
            const opening = gsap.timeline({ defaults: { ease: "power3.out" } });
            opening
                .to(notebook, {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                duration: 0.7,
                ease: "power2.out",
            })
                .to(cover, { rotationY: -6, duration: 0.25, ease: "power1.out" }, "+=0.15")
                .to(cover, { rotationY: -172, duration: 1.5, ease: "power3.inOut" }, ">")
                .to(cover, { autoAlpha: 0, duration: 0.45, ease: "power1.in" }, "-=0.6")
                .to(revealItems, {
                autoAlpha: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.12,
                ease: "power2.out",
            }, "-=0.7")
                .to(cards, {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                duration: 0.6,
                stagger: 0.16,
                ease: "back.out(1.35)",
            }, "-=0.3")
                .to(notes, {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                rotation: (index) => noteRotations[index] ?? 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "back.out(1.5)",
            }, "-=0.3")
                .to(sparks, { autoAlpha: 0.85, scale: 1, duration: 0.35, stagger: 0.1 }, "-=0.4");
            notes.forEach((note, index) => {
                gsap.to(note, {
                    yPercent: index % 2 === 0 ? -2.5 : 2.5,
                    duration: 2.4 + index * 0.25,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                    delay: 3.5,
                });
            });
            sparks.forEach((spark, index) => {
                gsap.to(spark, {
                    rotation: index % 2 === 0 ? 22 : -22,
                    scale: 0.82,
                    duration: 1.8 + index * 0.2,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                    delay: 2.5,
                });
            });
            document
                .querySelectorAll(".exam-button")
                .forEach((button) => {
                button.addEventListener("pointerenter", () => gsap.to(button, { y: -3, duration: 0.2, ease: "power2.out" }));
                button.addEventListener("pointerleave", () => gsap.to(button, { y: 0, duration: 0.25 }));
            });
            cards.forEach((card) => {
                card.addEventListener("pointerenter", () => gsap.to(card, { y: -5, duration: 0.22, ease: "power2.out" }));
                card.addEventListener("pointerleave", () => gsap.to(card, { y: 0, duration: 0.25, ease: "power2.out" }));
            });
            const layout = document.querySelector(".notebook-layout");
            if (layout && window.matchMedia("(pointer: fine)").matches) {
                layout.addEventListener("pointermove", (event) => {
                    const bounds = layout.getBoundingClientRect();
                    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
                    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
                    notes.forEach((note, index) => {
                        const distance = (index + 1) * 6;
                        gsap.to(note, {
                            x: x * distance,
                            y: y * distance,
                            duration: 0.55,
                            ease: "power2.out",
                            overwrite: "auto",
                        });
                    });
                });
                layout.addEventListener("pointerleave", () => {
                    notes.forEach((note) => gsap.to(note, {
                        x: 0,
                        y: 0,
                        duration: 0.5,
                        ease: "power2.out",
                        overwrite: "auto",
                    }));
                });
            }
        }
    }
}
/* =========================================
   Exam page
========================================= */
function initExamPage(stream) {
    const examTimer = document.getElementById("examTimer");
    const timeText = document.getElementById("timeText");
    const fill = document.getElementById("fill");
    const reaper = document.getElementById("reaper");
    const cameraVideo = document.getElementById("cameraVideo");
    const cameraPlaceholder = document.getElementById("cameraPlaceholder");
    const cameraState = document.getElementById("cameraState");
    const cameraStatusText = document.getElementById("cameraStatusText");
    const questionNums = document.getElementById("questionNums");
    const currentNum = document.getElementById("currentNum");
    const totalNum = document.getElementById("totalNum");
    const progressFill = document.getElementById("progressFill");
    const progressPercent = document.getElementById("progressPercent");
    const answeredCount = document.getElementById("answeredCount");
    const answeredProgress = document.getElementById("answeredProgress");
    const answersContainer = document.getElementById("answers");
    const markBtn = document.getElementById("markBtn");
    const prevQuestion = document.getElementById("prevQuestion");
    const nextQuestion = document.getElementById("nextQuestion");
    const submitBtn = document.getElementById("submitBtn");
    const lockOverlay = document.getElementById("lockOverlay");
    const lockReason = document.getElementById("lockReason");
    const returnFullscreenBtn = document.getElementById("returnFullscreenBtn");
    const examDuration = 2 * 60;
    const totalQuestions = 20;
    const MAX_VIOLATIONS = 3;
    let timer;
    let startTime = 0;
    let currentQuestion = 1;
    let examStarted = true;
    let examSubmitted = false;
    let violations = 0;
    let lastViolationAt = 0;
    let dialogOpen = false; // alert/confirm cause blur, so ignore them
    const userAnswers = {};
    const markedQuestions = new Set();
    const visitedQuestions = new Set([1]);
    // ---------- Timer ----------
    function startTimer() {
        startTime = Date.now();
        timer = window.setInterval(() => {
            const elapsedTime = (Date.now() - startTime) / 1000;
            const remainingTime = Math.max(0, examDuration - elapsedTime);
            const hours = Math.floor(remainingTime / 3600);
            const minutes = Math.floor((remainingTime % 3600) / 60);
            const seconds = Math.floor(remainingTime % 60);
            timeText.textContent =
                `${String(hours).padStart(2, "0")}:` +
                    `${String(minutes).padStart(2, "0")}:` +
                    `${String(seconds).padStart(2, "0")}`;
            const progress = Math.min(elapsedTime / examDuration, 1) * 100;
            fill.style.width = `${progress}%`;
            reaper.style.left = `${progress}%`;
            if (remainingTime <= 300 && remainingTime > 0) {
                examTimer.classList.add("danger");
            }
            if (remainingTime <= 0) {
                stopTimer();
                finishExam();
            }
        }, 250);
    }
    function stopTimer() {
        if (timer !== undefined) {
            clearInterval(timer);
            timer = undefined;
        }
    }
    // ---------- Camera ----------
    function startCamera(mediaStream) {
        cameraVideo.srcObject = mediaStream;
        cameraVideo.muted = true;
        cameraVideo.autoplay = true;
        cameraVideo.playsInline = true;
        void cameraVideo.play().catch(() => {
            setCameraState("Error", "Unable to display camera preview", "error");
        });
        cameraPlaceholder.classList.add("hidden");
        setCameraState("Active", "Camera is active", "active");
    }
    function setCameraState(label, message, state) {
        cameraState.classList.remove("active", "error");
        if (state !== "pending") {
            cameraState.classList.add(state);
        }
        cameraState.innerHTML = `<i></i> ${label}`;
        cameraStatusText.textContent = message;
    }
    // ---------- Questions ----------
    function saveCurrentAnswer() {
        const selected = answersContainer.querySelector('input[name="answer"]:checked');
        if (selected) {
            userAnswers[currentQuestion] = selected.value;
        }
        else {
            delete userAnswers[currentQuestion];
        }
    }
    function updateQuestionUI() {
        currentNum.textContent = String(currentQuestion);
        totalNum.textContent = String(totalQuestions);
        const progress = (currentQuestion / totalQuestions) * 100;
        progressFill.style.width = `${progress}%`;
        progressPercent.textContent = `${Math.round(progress)}%`;
        const selectedAnswer = userAnswers[currentQuestion];
        answersContainer
            .querySelectorAll('input[name="answer"]')
            .forEach((input) => {
            input.checked = input.value === selectedAnswer;
        });
        markBtn.classList.toggle("active", markedQuestions.has(currentQuestion));
        markBtn.querySelector("span").textContent = markedQuestions.has(currentQuestion)
            ? "Marked for review"
            : "Mark for review";
        prevQuestion.disabled = currentQuestion === 1;
        nextQuestion.disabled = currentQuestion === totalQuestions;
        updateNavigator();
    }
    function updateNavigator() {
        const buttons = questionNums.querySelectorAll(".question-num");
        buttons.forEach((button) => {
            const number = Number(button.dataset.question);
            button.classList.toggle("active", number === currentQuestion);
            button.classList.toggle("answered", Boolean(userAnswers[number]));
            button.classList.toggle("marked", markedQuestions.has(number));
            button.classList.toggle("needs-review", visitedQuestions.has(number) &&
                !userAnswers[number] &&
                !markedQuestions.has(number));
            button.setAttribute("aria-current", number === currentQuestion ? "step" : "false");
        });
        const answered = Object.keys(userAnswers).length;
        answeredCount.textContent = String(answered);
        answeredProgress.style.width = `${(answered / totalQuestions) * 100}%`;
    }
    function goToQuestion(questionNumber) {
        if (!examStarted || examSubmitted)
            return;
        saveCurrentAnswer();
        currentQuestion = Math.min(Math.max(questionNumber, 1), totalQuestions);
        visitedQuestions.add(currentQuestion);
        updateQuestionUI();
    }
    answersContainer.addEventListener("change", () => {
        if (!examStarted || examSubmitted)
            return;
        saveCurrentAnswer();
        updateNavigator();
    });
    questionNums.addEventListener("click", (event) => {
        const button = event.target.closest(".question-num");
        if (!button)
            return;
        goToQuestion(Number(button.dataset.question));
    });
    prevQuestion.addEventListener("click", () => goToQuestion(currentQuestion - 1));
    nextQuestion.addEventListener("click", () => goToQuestion(currentQuestion + 1));
    markBtn.addEventListener("click", () => {
        if (!examStarted || examSubmitted)
            return;
        if (markedQuestions.has(currentQuestion)) {
            markedQuestions.delete(currentQuestion);
        }
        else {
            markedQuestions.add(currentQuestion);
        }
        updateQuestionUI();
    });
    // ---------- Calculator ----------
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
    // ---------- Block keyboard + right click ----------
    document.addEventListener("keydown", (event) => {
        if (!examStarted || examSubmitted)
            return;
        event.preventDefault();
        event.stopPropagation();
    }, true);
    document.addEventListener("contextmenu", (event) => {
        if (!examStarted || examSubmitted)
            return;
        event.preventDefault();
        event.stopPropagation();
    }, true);
    // ---------- Fullscreen / tab-switch lock ----------
    function registerViolation(reason) {
        if (!examStarted || examSubmitted || dialogOpen)
            return;
        // avoid double counting (blur + visibilitychange + fullscreenchange together)
        const now = Date.now();
        if (now - lastViolationAt < 1500)
            return;
        lastViolationAt = now;
        violations++;
        if (violations >= MAX_VIOLATIONS) {
            finishExam(true);
            return;
        }
        lockReason.textContent = `${reason} Warning ${violations} of ${MAX_VIOLATIONS} — the exam will be submitted automatically after ${MAX_VIOLATIONS}.`;
        lockOverlay.hidden = false;
    }
    document.addEventListener("fullscreenchange", () => {
        if (examSubmitted)
            return;
        if (!document.fullscreenElement) {
            registerViolation("You exited fullscreen mode.");
        }
    });
    document.addEventListener("visibilitychange", () => {
        if (document.hidden)
            registerViolation("You left the exam tab.");
    });
    window.addEventListener("blur", () => {
        registerViolation("The exam window lost focus.");
    });
    returnFullscreenBtn.addEventListener("click", async () => {
        try {
            await enterFullscreen();
            lockOverlay.hidden = true;
        }
        catch {
            lockReason.textContent =
                "Fullscreen is required to continue. Please try again.";
        }
    });
    // ---------- Submit ----------
    function finishExam(forced = false) {
        if (examSubmitted)
            return;
        saveCurrentAnswer();
        examSubmitted = true;
        stopTimer();
        lockOverlay.hidden = true;
        const answered = Object.keys(userAnswers).length;
        dialogOpen = true;
        window.alert(forced
            ? `Exam submitted automatically because of repeated violations. You answered ${answered} out of ${totalQuestions} questions.`
            : `Exam finished. You answered ${answered} out of ${totalQuestions} questions.`);
        dialogOpen = false;
        stream.getTracks().forEach((track) => track.stop());
        if (document.fullscreenElement)
            void document.exitFullscreen();
    }
    submitBtn.addEventListener("click", () => {
        if (!examStarted || examSubmitted)
            return;
        saveCurrentAnswer();
        const unanswered = totalQuestions - Object.keys(userAnswers).length;
        const message = unanswered > 0
            ? `You still have ${unanswered} unanswered question(s). Are you sure you want to submit?`
            : "Are you sure you want to submit your exam?";
        dialogOpen = true;
        const ok = window.confirm(message);
        dialogOpen = false;
        if (ok)
            finishExam();
    });
    // ---------- Start ----------
    startCamera(stream);
    updateQuestionUI();
    startTimer();
}
/* =========================================
   Navigation: Join button (fullscreen + camera)
========================================= */
function setupExamlyNavigation() {
    const welcomePage = document.getElementById("welcomePage");
    const examPage = document.getElementById("examPage");
    const joinButton = document.getElementById("joinExamButton");
    const permissionMessage = document.getElementById("cameraPermissionMessage");
    if (!welcomePage || !examPage || !joinButton)
        return;
    joinButton.addEventListener("click", async (event) => {
        event.preventDefault();
        if (joinButton.dataset.loading === "true")
            return;
        if (!navigator.mediaDevices?.getUserMedia) {
            if (permissionMessage)
                permissionMessage.textContent =
                    "Camera access requires HTTPS or localhost. Please open the project through a local development server.";
            return;
        }
        joinButton.dataset.loading = "true";
        joinButton.setAttribute("aria-disabled", "true");
        try {
            // 1) Fullscreen FIRST (must run inside the click gesture)
            if (permissionMessage)
                permissionMessage.textContent = "Entering fullscreen mode...";
            await enterFullscreen();
            // 2) Then camera
            if (permissionMessage)
                permissionMessage.textContent =
                    "Please allow camera access to continue to the exam.";
            examCameraStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "user" },
                audio: false,
            });
            welcomePage.hidden = true;
            examPage.hidden = false;
            document.documentElement.dataset.view = "exam";
            initExamPage(examCameraStream);
            window.scrollTo({ top: 0, behavior: "instant" });
        }
        catch (error) {
            const denied = error instanceof DOMException &&
                (error.name === "NotAllowedError" ||
                    error.name === "PermissionDeniedError");
            if (permissionMessage) {
                permissionMessage.textContent = denied
                    ? "Permission denied. Fullscreen and camera are both required to enter the exam."
                    : "Could not start the exam. Fullscreen or camera is not available on this device.";
            }
            joinButton.dataset.loading = "false";
            joinButton.removeAttribute("aria-disabled");
            examCameraStream?.getTracks().forEach((track) => track.stop());
            examCameraStream = null;
            if (document.fullscreenElement)
                void document.exitFullscreen();
        }
    });
    window.addEventListener("beforeunload", () => {
        examCameraStream?.getTracks().forEach((track) => track.stop());
    });
}
document.addEventListener("DOMContentLoaded", () => {
    initWelcomePage();
    setupExamlyNavigation();
});
