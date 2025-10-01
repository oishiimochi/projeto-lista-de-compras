const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");

yesBtn.addEventListener("click", function () {
    window.open("additem.html", "_blank");
});

noBtn.addEventListener("click", function () {
    message.textContent = "Thank you, we hope to see you soon!";
});
