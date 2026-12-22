import { addUser, arrOfUsers, type SignUp } from "../../db/auth.db.js";
import { validateSignup } from "../../validation/auth.validation.js";


let firstNameInput = document.getElementById("firstName") as HTMLInputElement;

let lastNameInput = document.getElementById("lastName") as HTMLInputElement;
let emailInput = document.getElementById("signupEmail") as HTMLInputElement;
let passwordInput = document.getElementById("signupPassword") as HTMLInputElement;
let cpasswordInput = document.getElementById("confirmPassword") as HTMLInputElement;
let submitBtn = document.getElementById("btn-primary") as HTMLInputElement;





function getInputs():SignUp {
    return {
      fullName: `${firstNameInput.value} ${lastNameInput.value}`,
      email: emailInput.value,
      password: passwordInput.value,
      confirmPassword:cpasswordInput.value,
    };
}



function checkEmailExist(input: SignUp):SignUp|undefined {

        let foundUser = arrOfUsers.find((user) => {
            return user.email === input.email 
        });
    return foundUser
}
const authContainer = document.getElementById("authContainer");


submitBtn.addEventListener('click',(e)=>{
    e.preventDefault()
    
    let user = getInputs()
    let checker:boolean = validateSignup(user)
    let emailBoolean = checkEmailExist(user);
    if (emailBoolean) {
        alert('email exist')
    }
    else{
        
        if (checker) {
            addUser(user);
            
            authContainer?.classList.remove("signup-mode");
          
        }else{
            // alert('Tasnem')
        }
    }


})