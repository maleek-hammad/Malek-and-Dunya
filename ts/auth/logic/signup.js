import { addUser, arrOfUsers } from "../../db/auth.db.js";
import { validateSignup } from "../../validation/auth.validation.js";
let firstNameInput = document.getElementById("firstName");
let lastNameInput = document.getElementById("lastName");
let emailInput = document.getElementById("signupEmail");
let passwordInput = document.getElementById("signupPassword");
let cpasswordInput = document.getElementById("confirmPassword");
let submitBtn = document.getElementById("btn-primary");
function getInputs() {
    return {
        fullName: `${firstNameInput.value} ${lastNameInput.value}`,
        email: emailInput.value,
        password: passwordInput.value,
        confirmPassword: cpasswordInput.value,
    };
}
function checkEmailExist(input) {
    let foundUser = arrOfUsers.find((user) => {
        return user.email === input.email;
    });
    return foundUser;
}
const authContainer = document.getElementById("authContainer");
submitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    let user = getInputs();
    let checker = validateSignup(user);
    let emailBoolean = checkEmailExist(user);
    if (emailBoolean) {
        alert('email exist');
    }
    else {
        if (checker) {
            addUser(user);
            authContainer?.classList.remove("signup-mode");
        }
        else {
            // alert('Tasnem')
        }
    }
});
