let currentUser = localStorage.getItem("currentuser");
if (currentUser) {
    let user = JSON.parse(currentUser);
    let entereduser = document.getElementById("welcome-username");
    if (entereduser) {
        entereduser.textContent = `hello, ${user.fullName}`;
    }
}