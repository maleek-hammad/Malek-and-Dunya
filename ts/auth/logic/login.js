import { arrOfUsers } from './../../db/auth.db.js';
let emailInput = document.getElementById("login-email");
let passwordInput = document.getElementById("login-password");
let submitBtn = document.getElementById("btn-primary-login");
function getLoginInputs() {
    return {
        email: emailInput.value,
        password: passwordInput.value,
    };
}
function checkUserExist(input) {
    let foundUser = arrOfUsers.find((user) => {
        return user.email === input.email && user.password === input.password;
    });
    return foundUser;
}
submitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    let user = getLoginInputs();
    let foundUser = checkUserExist(user);
    if (foundUser) {
        sessionStorage.setItem("currentUser", JSON.stringify(foundUser));
        window.location.replace("./welcome.html");
    }
    else {
        alert('login failed');
    }
});
