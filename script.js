const MAX_ATTEMPTS = 7;

const form = document.querySelector("#guess-form");
const slider = document.querySelector("#guess-slider");
const guessValue = document.querySelector("#guess-value");
const visualValue = document.querySelector("#visual-value");
const attemptsLeft = document.querySelector("#attempts-left");
const attemptDots = document.querySelector("#attempt-dots");
const feedback = document.querySelector("#feedback");
const trackFill = document.querySelector("#track-fill");
const trackMarker = document.querySelector("#track-marker");
const guessMarkers = document.querySelector("#guess-markers");
const mapCaption = document.querySelector("#map-caption");
const guessButton = document.querySelector("#guess-button");
const restartButton = document.querySelector("#restart-button");
const orbitCore = document.querySelector(".orbit-core");

let secretNumber;
let guesses;
let gameOver;

function randomNumber() {
  return Math.floor(Math.random() * 100) + 1;
}

function updateVisualization() {
  const guess = Number(slider.value);
  const position = ((guess - 1) / 99) * 100;
  guessValue.textContent = guess;
  visualValue.textContent = guess;
  trackFill.style.width = `${position}%`;
  trackMarker.style.left = `${position}%`;
}

function updateAttempts() {
  const remaining = MAX_ATTEMPTS - guesses.length;
  attemptsLeft.textContent = remaining;
  attemptDots.querySelectorAll(".attempt-dot").forEach((dot, index) => {
    dot.classList.toggle("used", index >= remaining);
  });
}

function addGuessMarker(guess, isCorrect) {
  const marker = document.createElement("span");
  marker.className = `guess-marker${isCorrect ? " correct" : ""}`;
  marker.style.left = `${((guess - 1) / 99) * 100}%`;
  marker.title = `Intento: ${guess}`;
  guessMarkers.append(marker);
}

function setFeedback(message, state = "") {
  feedback.textContent = message;
  feedback.className = `feedback${state ? ` ${state}` : ""}`;
}

function finishGame(won) {
  gameOver = true;
  slider.disabled = true;
  guessButton.disabled = true;
  guessButton.style.opacity = "0.55";
  restartButton.hidden = false;
  if (!won) {
    setFeedback(`Se acabaron los intentos. El número era ${secretNumber}.`, "high");
    mapCaption.textContent = `El número secreto era ${secretNumber}.`;
  }
}

function startGame() {
  secretNumber = randomNumber();
  guesses = [];
  gameOver = false;
  slider.disabled = false;
  guessButton.disabled = false;
  guessButton.style.opacity = "";
  slider.value = 50;
  guessMarkers.replaceChildren();
  restartButton.hidden = true;
  mapCaption.textContent = "Tu intuición, en el mapa.";
  updateVisualization();
  updateAttempts();
  setFeedback("Mueve el control y haz tu primera apuesta.");
}

slider.addEventListener("input", updateVisualization);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (gameOver) return;

  const guess = Number(slider.value);
  if (guesses.includes(guess)) {
    setFeedback("Ya probaste ese número. Elige otro.", "high");
    return;
  }

  guesses.push(guess);
  const isCorrect = guess === secretNumber;
  addGuessMarker(guess, isCorrect);
  updateAttempts();
  orbitCore.classList.remove("bump");
  requestAnimationFrame(() => orbitCore.classList.add("bump"));

  if (isCorrect) {
    setFeedback(`¡Exacto! Encontraste el ${secretNumber} en ${guesses.length} ${guesses.length === 1 ? "intento" : "intentos"}.`, "won");
    mapCaption.textContent = "¡Le diste justo al centro!";
    finishGame(true);
    return;
  }

  const hint = guess < secretNumber ? "más alto" : "más bajo";
  setFeedback(`${guess < secretNumber ? "Un poco bajo" : "Un poco alto"}… prueba con un número ${hint}.`, guess < secretNumber ? "low" : "high");
  mapCaption.textContent = guess < secretNumber ? "El secreto está más a la derecha →" : "← El secreto está más a la izquierda";

  if (guesses.length === MAX_ATTEMPTS) {
    finishGame(false);
  }
});

restartButton.addEventListener("click", startGame);

for (let index = 0; index < MAX_ATTEMPTS; index += 1) {
  const dot = document.createElement("span");
  dot.className = "attempt-dot";
  attemptDots.append(dot);
}

startGame();
