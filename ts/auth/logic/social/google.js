"use strict";
// declare const google: any;
// // const GOOGLE_CLIENT_ID = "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";
// let googleSignUPIcon = document.getElementById(
//   "google-signup",
// ) as HTMLButtonElement | null;
// function handleGoogleResponse(response: any): void {
//   // Google returns a credential (ID token)
//   const credential = response.credential;
//   // Decode the payload to read basic user information
//   const payload = JSON.parse(atob(credential.split(".")[1]));
//   console.log("Google User:", {
//     name: payload.name,
//     email: payload.email,
//     picture: payload.picture,
//     googleId: payload.sub,
//   });
// }
// function initializeGoogle(): void {
//   google.accounts.id.initialize({
//     client_id: GOOGLE_CLIENT_ID,
//     callback: handleGoogleResponse,
//   });
// }
// googleSignUPIcon?.addEventListener("click", () => {
//   google.accounts.id.prompt();
// });
// // Wait until Google library is available
// const googleScript = document.querySelector(
//   'script[src="https://accounts.google.com/gsi/client"]',
// );
// googleScript?.addEventListener("load", initializeGoogle);
// // In case the library loaded before this file
// if (typeof google !== "undefined") {
//   initializeGoogle();
// }
