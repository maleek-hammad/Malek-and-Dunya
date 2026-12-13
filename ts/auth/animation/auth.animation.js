"use strict";
const authContainer = document.getElementById("authContainer");
const goSignup = document.getElementById("goSignup");
const goLogin = document.getElementById("goLogin");
goSignup.addEventListener("click", () => {
    authContainer.classList.add("signup-mode");
});
goLogin.addEventListener("click", () => {
    authContainer.classList.remove("signup-mode");
});
