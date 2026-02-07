/* Sparkles */
const sparkleContainer = document.getElementById("sparkles");
for (let i = 0; i < 30; i++) {
  const s = document.createElement("div");
  s.className = "sparkle";
  s.style.left = Math.random() * 100 + "%";
  s.style.top = Math.random() * 100 + "%";
  s.style.animationDuration = 4 + Math.random() * 4 + "s";
  sparkleContainer.appendChild(s);
}

/* Questions */
const questions = [
  "Do you want to play with me?",
  "Do you really want to play with me?",
  "Are you sure?"
];

let current = 0;

const questionEl = document.getElementById("question");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const catBox = document.getElementById("catVideoContainer");
const jumpscare = document.getElementById("jumpscare");
const scareVideo = document.getElementById("scareVideo");

/* 🔄 Reset NO button beside YES */
function resetNoButton() {
  noBtn.style.position = "relative";
  noBtn.style.left = "0";
  noBtn.style.top = "0";
}

/* 😈 NO button runs away */
noBtn.addEventListener("pointerdown", (e) => {
  e.preventDefault();

  noBtn.style.position = "fixed";

  const maxX = window.innerWidth - noBtn.offsetWidth;
  const maxY = window.innerHeight - noBtn.offsetHeight;

  noBtn.style.left = Math.random() * maxX + "px";
  noBtn.style.top = Math.random() * maxY + "px";
});

/* YES button */
yesBtn.addEventListener("click", () => {
  current++;
  catBox.style.display = "block";
  resetNoButton(); // balik tabi ng YES

  if (current < questions.length) {
    questionEl.textContent = questions[current];
  } else {
    jumpscare.style.display = "block";
    scareVideo.currentTime = 0;
    scareVideo.play();
  }
});

scareVideo.addEventListener("ended", () => {
  jumpscare.style.display = "none";
});
