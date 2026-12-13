// interface SignUp {
//   firstName: string;
//   lastName: string;
//   email: string;
//   password: string;
//   confirmPassword: string;
//   terms: boolean;
// }
// interface SignUpErrors {
//   firstName?: string;
//   lastName?: string;
//   email?: string;
//   password?: string;
//   confirmPassword?: string;
//   terms?: string;
// }

let firstNameInput = document.getElementById("firstName") as HTMLInputElement;
let lastNameInput = document.getElementById("lastName") as HTMLInputElement;
let emailInput = document.getElementById("signupEmail") as HTMLInputElement;
let passwordInput = document.getElementById(
  "signupPassword",
) as HTMLInputElement;
let cpasswordInput = document.getElementById(
  "confirmPassword",
) as HTMLInputElement;

// console.log("validation");

let firstNameError = document.getElementById("firstNameError") as HTMLElement;
let lastNameError = document.getElementById("lastNameError") as HTMLElement;
let signupemailError = document.getElementById(
  "signupEmailError",
) as HTMLElement;
let passwordError = document.getElementById(
  "signupPasswordError",
) as HTMLElement;
let fiError = document.getElementById("confirmPasswordError") as HTMLElement;

function validateFirstName(value: string): string {
  let name = value.trim();

  if (name === "") {
    return "";
  }

  if (!/^[A-Za-z]+$/.test(name)) {
    return "Name must contain letters only";
  }

  if (!/^[A-Z]/.test(name)) {
    return "First letter must be uppercase";
  }

  if (!/^[A-Z][a-z]*$/.test(name)) {
    return "All letters after the first must be lowercase";
  }

  return "";
}

firstNameInput.addEventListener("input", () => {
  firstNameError.textContent = validateFirstName(firstNameInput.value);
});

lastNameInput.addEventListener("input", () => {
  lastNameError.textContent = validateFirstName(lastNameInput.value);
});

function validateEmail(value: string): string {
  let email = value.trim();

  if (email === "") {
    return "";
  }

  if (email.includes(" ")) {
    return "Email cannot contain spaces";
  }

  if (!email.includes("@")) {
    return "Email must contain @";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "Enter a valid email address";
  }

  return "";
}
emailInput.addEventListener("input", () => {
  signupemailError.textContent = validateEmail(emailInput.value);
});

function validatePassword(value: string): string {
  if (value === "") {
    return "";
  }

  if (value.length < 8) {
    return "Password must be at least 8 characters";
  }

  if (!/[A-Za-z]/.test(value)) {
    return "Password must contain at least one letter";
  }

  if (!/[0-9]/.test(value)) {
    return "Password must contain at least one number";
  }

  return "";
}

function validateConfirmPassword(value: string, password: string): string {
  if (value === "") {
    return "";
  }

  if (value !== password) {
    return "Passwords do not match";
  }

  return "";
}
passwordInput.addEventListener("input", () => {
  passwordError.textContent = validatePassword(passwordInput.value);

  fiError.textContent = validateConfirmPassword(
    cpasswordInput.value,
    passwordInput.value,
  );
});
cpasswordInput.addEventListener("input", () => {
  fiError.textContent = validateConfirmPassword(
    cpasswordInput.value,
    passwordInput.value,
  );
});

// function validateSignup(data: SignUp): boolean {

//   let isValid: boolean = true;

//   if (data.firstName.trim() === "") {
//     firstNameError.textContent = "Field is Required";
//     isValid = false;
//   } else if (!/^[A-Z][a-z]*$/.test(data.firstName.trim())) {
//     firstNameError.textContent = "Enter a Valid Name";
//     isValid = false;
//   } else {
//     firstNameError.textContent = "";
//   }

//   if (data.lastName.trim() === "") {
//     // lastNameError.textContent = "Field is Required";
//     isValid = false;
//   } else if (!/^[A-Z][a-z]*$/.test(data.lastName.trim())) {
//     lastNameError.textContent = "Enter a Valid Name";
//     isValid = false;
//   } else {
//     lastNameError.textContent = "";
//   }

//   if (data.email.trim() === "") {
//     signupemailError.textContent = "Field is Required";
//     isValid = false;
//   } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
//     signupemailError.textContent = "Enter a Valid Email";
//     isValid = false;
//   } else {
//     signupemailError.textContent = "";
//   }

//   if (data.password.trim() === "") {
//     passwordError.textContent = "Field is Required";
//     isValid = false;
//   } else if (data.password.length < 8) {
//     passwordError.textContent = "At least 8 characters";
//     isValid = false;
//   } else {
//     passwordError.textContent = "";
//   }

//   if (data.confirmPassword.trim() === "") {
//     fiError.textContent = "Field is Required";
//     isValid = false;
//   } else if (data.confirmPassword !== data.password) {
//     fiError.textContent = "Incorrect Password";
//     isValid = false;
//   } else {
//     fiError.textContent = "";
//   }
//   return isValid;
// }

interface SignUp {
  fullName: string;
  email: string;
  password: string;
  confirmPassword?: string;
}

export function validateSignup(user: SignUp): boolean {
  let isValid = true;

  // Full Name
  let names = user.fullName.trim().split(/\s+/);

  if (user.fullName.trim() === "") {
    firstNameError.textContent = "First Name is required";
    lastNameError.textContent = "Last Name is required";
    isValid = false;
  } else if (names.length !== 2) {
    firstNameError.textContent = "Enter First and Last Name";
    lastNameError.textContent = "";
    isValid = false;
  } else {
    firstNameError.textContent = validateFirstName(names[0]!);
    lastNameError.textContent = validateFirstName(names[1]!);

    if (firstNameError.textContent !== "" || lastNameError.textContent !== "") {
      isValid = false;
    }
  }

  // Email
  if (user.email.trim() === "") {
    signupemailError.textContent = "Email is required";
    isValid = false;
  } else {
    signupemailError.textContent = validateEmail(user.email);

    if (signupemailError.textContent !== "") isValid = false;
  }

  // Password
  if (user.password === "") {
    passwordError.textContent = "Password is required";
    isValid = false;
  } else {
    passwordError.textContent = validatePassword(user.password);

    if (passwordError.textContent !== "") isValid = false;
  }

  // Confirm Password
  if (!user.confirmPassword) {
    fiError.textContent = "Please confirm your password";
    isValid = false;
  } else {
    fiError.textContent = validateConfirmPassword(
      user.confirmPassword,
      user.password,
    );

    // if (fiError.textContent !== "") isValid = false;
  }
console.log({
  fullName: user.fullName,
  email: user.email,
  password: user.password,
  confirmPassword: user.confirmPassword,
  isValid
});
  return isValid;
}