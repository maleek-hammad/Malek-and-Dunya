"use strict";
const currentUser = sessionStorage.getItem("currentUser");
if (!currentUser) {
    window.location.replace("./login.html");
}
