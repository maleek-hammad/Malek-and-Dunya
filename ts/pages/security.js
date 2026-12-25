const MAX_EXITS = 1;
export function createExamGuard(options) {
    const examPage = document.getElementById("examPage");
    const overlay = document.getElementById("lockOverlay");
    const reasonText = document.getElementById("lockReason");
    const returnBtn = document.getElementById("returnFullscreenBtn");
    let active = false;
    let locked = false;
    let exits = 0;
    function block(event) {
        if (!active)
            return;
        event.preventDefault();
        event.stopImmediatePropagation();
    }
    async function enterFullscreen() {
        if (!document.fullscreenElement) {
            await document.documentElement.requestFullscreen();
        }
        try {
            const keyboard = navigator.keyboard;
            await keyboard?.lock?.();
        }
        catch (error) {
            console.log("Keyboard Lock is not available:", error);
        }
    }
    function violate(reason) {
        if (!active || locked)
            return;
        locked = true;
        exits++;
        options.onPause();
        examPage.classList.add("is-locked");
        overlay.hidden = false;
        if (exits > MAX_EXITS) {
            returnBtn.hidden = true;
            reasonText.textContent = "Your exam has been terminated due to multiple violations.";
            setTimeout(() => {
                window.location.replace("./result.html");
            }, 3000);
        }
        else {
            returnBtn.hidden = false;
            reasonText.textContent = "This is your only warning. Leaving again will end the exam.";
        }
    }
    const blockedEvents = [
        "keydown",
        "keypress",
        "keyup",
        "contextmenu",
        "copy",
        "cut",
        "paste",
        "selectstart",
        "dragstart",
        "drop",
        "auxclick"
    ];
    blockedEvents.forEach((eventName) => {
        window.addEventListener(eventName, block, true);
    });
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            violate("You switched tabs or minimized the window");
        }
    });
    window.addEventListener("blur", () => {
        violate("You left the exam window");
    });
    document.addEventListener("fullscreenchange", () => {
        if (!document.fullscreenElement) {
            violate("You left fullscreen mode");
        }
    });
    returnBtn.addEventListener("click", async () => {
        if (exits > MAX_EXITS)
            return;
        try {
            await enterFullscreen();
            locked = false;
            overlay.hidden = true;
            examPage.classList.remove("is-locked");
            options.onResume();
        }
        catch (error) {
            console.log("Fullscreen error:", error);
        }
    });
    window.addEventListener("popstate", () => {
        if (active) {
            history.pushState(null, "", location.href);
        }
    });
    window.addEventListener("beforeunload", (event) => {
        if (active) {
            event.preventDefault();
        }
    });
    return {
        enterFullscreen,
        start() {
            active = true;
            history.pushState(null, "", location.href);
        },
        stop() {
            active = false;
            navigator.keyboard?.unlock?.();
        }
    };
}
