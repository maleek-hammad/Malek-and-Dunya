import { arrOfUsers } from './../../db/auth.db.js';

interface Login {
  email: string;
  password: string;
}

let emailInput = document.getElementById("login-email") as HTMLInputElement;
let passwordInput = document.getElementById(
  "login-password",
) as HTMLInputElement;

let submitBtn = document.getElementById("btn-primary-login") as HTMLInputElement;

function getLoginInputs():Login{
    return {
    email: emailInput.value,
    password: passwordInput.value,
    }
}

function checkUserExist(user:Login):boolean {
    if (!(user.email == arrOfUsers[0]?.email && user.password == arrOfUsers[0]?.password) ) {
            return false;
    }else{
        alert('login success')
    return true
    }

}

// function logicOFLogin() {
//     let user = getLoginInputs()
//     checkUserExist(user)

// }

submitBtn.addEventListener('click',(e)=>{
    e.preventDefault()
    let user = getLoginInputs();
    if (checkUserExist(user)) {
        alert('login sucess')
    }
    alert('login failed')
    console.log(5);
    
})