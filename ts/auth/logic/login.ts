import { arrOfUsers } from './../../db/auth.db.js';

interface Login {
  email: string;
  password: string;
}

let emailInput = document.getElementById("login-email") as HTMLInputElement;
let passwordInput = document.getElementById("login-password") as HTMLInputElement;
let submitBtn = document.getElementById("btn-primary-login") as HTMLInputElement;


function getLoginInputs():Login{
    return {
    email: emailInput.value,
    password: passwordInput.value,
    }
}

function checkUserExist(input:Login):Login|undefined {
    let foundUser = arrOfUsers.find((user) => {
      return user.email === input.email && user.password === input.password;
    });
    return foundUser
}



submitBtn.addEventListener('click',(e)=>{
    e.preventDefault()
    let user = getLoginInputs();
    let foundUser = checkUserExist(user);
    if (foundUser) {
        
        sessionStorage.setItem("currentUser", JSON.stringify(foundUser));
        
        window.location.replace("./welcome.html");
    }
    else{
    alert('login failed')
}    
})