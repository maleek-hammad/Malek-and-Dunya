const authContainer = document.getElementById("authContainer") as HTMLElement;

const goSignup = document.getElementById("goSignup") as HTMLElement;
const goLogin = document.getElementById("goLogin") as HTMLElement;

goSignup.addEventListener("click", () => {
  authContainer.classList.add("signup-mode");
});

goLogin.addEventListener("click", () => {
  authContainer.classList.remove("signup-mode");
});
