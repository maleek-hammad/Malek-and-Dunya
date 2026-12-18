import { arrOfUsers } from "../../db/auth.db.js";
import { validateSignup } from "../../validation/auth.validation.js";
// export const arrOfUsers:SignUp[] = [
// {
//     fullName: "Malek Hammad",
//     email: "malek@gmail.com",
//     password: "Malek2004",
// },
// {
//     fullName: "Donia Mahmoud",
//     email: "donia@gmail.com",
//     password: "Donia1234",
// },
// ];
let firstNameInput = document.getElementById("firstName");
let lastNameInput = document.getElementById("lastName");
let emailInput = document.getElementById("signupEmail");
let passwordInput = document.getElementById("signupPassword");
let cpasswordInput = document.getElementById("confirmPassword");
let submitBtn = document.getElementById("btn-primary");
function pushOnArrayOfUsers(user) {
    arrOfUsers.push(user);
}
function getInputs() {
    return {
        fullName: `${firstNameInput.value} ${lastNameInput.value}`,
        email: emailInput.value,
        password: passwordInput.value,
        confirmPassword: cpasswordInput.value,
    };
}
submitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    let user = getInputs();
    let checker = validateSignup(user);
    if (checker) {
        pushOnArrayOfUsers(user);
        localStorage.setItem("user", JSON.stringify(user));
        window.location.replace('./welcome.html');
    }
    else {
        alert('Tasnem');
    }
});
