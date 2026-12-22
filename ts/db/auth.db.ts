export interface SignUp {
  fullName: string;
  email: string;
  password: string;
  confirmPassword?: string;
}

  export let arrOfUsers: SignUp[] = JSON.parse(
    localStorage.getItem("users") || "[]",
  );

export function saveUsers(): void {
  localStorage.setItem("users", JSON.stringify(arrOfUsers));
}

export function addUser(user: SignUp): void {
  arrOfUsers.push(user);
  saveUsers();
}