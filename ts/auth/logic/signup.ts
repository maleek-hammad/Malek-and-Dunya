import { arrOfUsers } from "../../db/auth.db.js";
import { validateSignup } from "../../validation/auth.validation.js";
 interface SignUp {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}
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

let firstNameInput = document.getElementById("firstName") as HTMLInputElement;
let lastNameInput = document.getElementById("lastName") as HTMLInputElement;
let emailInput = document.getElementById("signupEmail") as HTMLInputElement;
let passwordInput = document.getElementById("signupPassword") as HTMLInputElement;
let cpasswordInput = document.getElementById(
  "confirmPassword",
) as HTMLInputElement;

let submitBtn = document.getElementById("btn-primary") as HTMLInputElement;
function pushOnArrayOfUsers(user:SignUp):void {
    arrOfUsers.push(user)

}


function getInputs():SignUp {
    return {
      fullName: `${firstNameInput.value} ${lastNameInput.value}`,
      email: emailInput.value,
      password: passwordInput.value,
      confirmPassword:cpasswordInput.value,
    };
}

submitBtn.addEventListener('click',(e)=>{
    e.preventDefault()
    let user = getInputs()
    let checker:boolean = validateSignup(user)
    if (checker) {
        pushOnArrayOfUsers(user);
        console.log(arrOfUsers);
        
        alert('loloololololy')
        
    }else{
        alert('mohamed')
    }


})