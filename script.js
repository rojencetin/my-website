// Part C · script.js
// When the button with id="hello" is clicked, write a message into the paragraph with id="message".
//
// Three steps, as in capsule 7 of the lecture:
//   1. find the button and the paragraph      document.querySelector("#hello")
//   2. listen for the click                   button.addEventListener("click", function () { ... });
//   3. change the text                        message.textContent = "...";
const button = document.querySelector("#hello");
const message = document.querySelector("#message");

button.addEventListener("click", function () {
    message.textContent = "Merhaba! Ben Rojen, sayfama hoş geldin.";
});