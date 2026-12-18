export let arrOfUsers = JSON.parse(localStorage.getItem("users") || "[]");
export function saveUsers() {
    localStorage.setItem("users", JSON.stringify(arrOfUsers));
}
export function addUser(user) {
    arrOfUsers.push(user);
    saveUsers();
}
