const MAX_ATTEMPTS = 7;
const KEYBOARD_OPERATORS = {
  "+": "add",
  "-": "subtract",
  "*": "multiply",
  "/": "divide",
};

const translations = {
  es: {
    "app.title": "NUMBERS — Adivina el número",
    "app.description": "Un juego de números y una calculadora interactiva, en español e inglés.",
    "app.home": "Numbers, inicio",
    "app.modes": "Modos de la aplicación",
    "app.gameMode": "Adivinar",
    "app.calculatorMode": "Calculadora",
    "app.language": "Idioma",
    "app.live": "EN VIVO",
    "app.footer": "HECHO PARA JUGAR CON LOS NÚMEROS",
    "game.eyebrow": "UN RETO PARA TU INTUICIÓN",
    "game.title": "¿Qué número<br />estoy pensando<span>?</span>",
    "game.titleAria": "¿Qué número estoy pensando?",
    "game.intro": "Estoy pensando en un número del <strong>1 al 100</strong>. ¿Puedes encontrarlo?",
    "game.attempts": "INTENTOS",
    "game.attemptsAria": "Intentos restantes",
    "game.chooseNumber": "ELIGE TU NÚMERO",
    "game.yourGuess": "TU APUESTA",
    "game.submit": "Probar suerte",
    "game.feedbackStart": "Mueve el control y haz tu primera apuesta.",
    "game.feedbackDuplicate": "Ya probaste ese número. Elige otro.",
    "game.feedbackWinOne": "¡Exacto! Encontraste el {number} en {count} intento.",
    "game.feedbackWinMany": "¡Exacto! Encontraste el {number} en {count} intentos.",
    "game.feedbackLost": "Se acabaron los intentos. El número era {number}.",
    "game.feedbackLow": "Un poco bajo… prueba con un número más alto.",
    "game.feedbackHigh": "Un poco alto… prueba con un número más bajo.",
    "game.numberMap": "MAPA DE NÚMEROS",
    "game.visualLabel": "Visualización de tus intentos",
    "game.mapStart": "Tu intuición, en el mapa.",
    "game.mapWin": "¡Le diste justo al centro!",
    "game.mapLost": "El número secreto era {number}.",
    "game.mapHigher": "El secreto está más a la derecha →",
    "game.mapLower": "← El secreto está más a la izquierda",
    "game.round": "RONDA 01",
    "game.restart": "Jugar otra vez",
    "calculator.eyebrow": "HERRAMIENTAS PARA JUGAR CON LOS NÚMEROS",
    "calculator.title": "Una calculadora<br />sencilla<span>.</span>",
    "calculator.titleAria": "Una calculadora sencilla.",
    "calculator.intro": "Haz cuentas rápidas con una calculadora que también puedes manejar desde el teclado.",
    "calculator.tip": "Consejo: también puedes usar las teclas numéricas, +, -, *, / y Enter.",
    "calculator.label": "Calculadora",
    "calculator.keys": "Teclas de la calculadora",
    "calculator.display": "Pantalla de la calculadora",
    "calculator.clear": "Borrar todo",
    "calculator.sign": "Cambiar el signo",
    "calculator.percent": "Porcentaje",
    "calculator.divide": "Dividir",
    "calculator.multiply": "Multiplicar",
    "calculator.subtract": "Restar",
    "calculator.add": "Sumar",
    "calculator.decimal": "Separador decimal",
    "calculator.equals": "Igual",
    "calculator.keyboardNote": "Usa los botones o el teclado de tu dispositivo.",
    "calculator.divideByZero": "No se puede dividir entre cero.",
  },
  en: {
    "app.title": "NUMBERS — Guess the number",
    "app.description": "A number guessing game and interactive calculator in English and Spanish.",
    "app.home": "Numbers, home",
    "app.modes": "App modes",
    "app.gameMode": "Guess",
    "app.calculatorMode": "Calculator",
    "app.language": "Language",
    "app.live": "LIVE",
    "app.footer": "MADE FOR PLAYING WITH NUMBERS",
    "game.eyebrow": "A CHALLENGE FOR YOUR INTUITION",
    "game.title": "What number<br />am I thinking<span>?</span>",
    "game.titleAria": "What number am I thinking?",
    "game.intro": "I'm thinking of a number from <strong>1 to 100</strong>. Can you find it?",
    "game.attempts": "ATTEMPTS",
    "game.attemptsAria": "Attempts remaining",
    "game.chooseNumber": "PICK YOUR NUMBER",
    "game.yourGuess": "YOUR GUESS",
    "game.submit": "Make a guess",
    "game.feedbackStart": "Move the slider and make your first guess.",
    "game.feedbackDuplicate": "You already tried that number. Pick another.",
    "game.feedbackWinOne": "Exactly! You found {number} in {count} guess.",
    "game.feedbackWinMany": "Exactly! You found {number} in {count} guesses.",
    "game.feedbackLost": "Out of guesses. The number was {number}.",
    "game.feedbackLow": "A little low… try a higher number.",
    "game.feedbackHigh": "A little high… try a lower number.",
    "game.numberMap": "NUMBER MAP",
    "game.visualLabel": "Visualization of your guesses",
    "game.mapStart": "Your intuition, mapped out.",
    "game.mapWin": "Right on target!",
    "game.mapLost": "The secret number was {number}.",
    "game.mapHigher": "The secret is farther right →",
    "game.mapLower": "← The secret is farther left",
    "game.round": "ROUND 01",
    "game.restart": "Play again",
    "calculator.eyebrow": "TOOLS FOR PLAYING WITH NUMBERS",
    "calculator.title": "A handy little<br />calculator<span>.</span>",
    "calculator.titleAria": "A handy little calculator.",
    "calculator.intro": "Do quick calculations with a calculator you can also control from your keyboard.",
    "calculator.tip": "Tip: you can also use your number keys, +, -, *, /, and Enter.",
    "calculator.label": "Calculator",
    "calculator.keys": "Calculator keys",
    "calculator.display": "Calculator display",
    "calculator.clear": "Clear all",
    "calculator.sign": "Change sign",
    "calculator.percent": "Percent",
    "calculator.divide": "Divide",
    "calculator.multiply": "Multiply",
    "calculator.subtract": "Subtract",
    "calculator.add": "Add",
    "calculator.decimal": "Decimal point",
    "calculator.equals": "Equals",
    "calculator.keyboardNote": "Use the buttons or your device keyboard.",
    "calculator.divideByZero": "Cannot divide by zero.",
  },
};

const form = document.querySelector("#guess-form");
const slider = document.querySelector("#guess-slider");
const guessValue = document.querySelector("#guess-value");
const visualValue = document.querySelector("#visual-value");
const attempts = document.querySelector("#attempts");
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
const calculatorView = document.querySelector("#calculator-view");
const calculatorDisplay = document.querySelector("#calculator-display");
const calculatorExpression = document.querySelector("#calculator-expression");
const calculatorNote = document.querySelector("#calculator-note");
const calculatorKeys = document.querySelector("#calculator-keys");

let language = "es";
let secretNumber;
let guesses;
let gameOver;
let gameMessage = { feedback: "game.feedbackStart", map: "game.mapStart", tone: "" };

const calculator = {
  display: "0",
  firstOperand: null,
  operator: null,
  waitingForOperand: true,
  expression: "",
  error: false,
  note: "calculator.keyboardNote",
};

function translate(key, values = {}) {
  return translations[language][key].replace(/\{(\w+)\}/g, (_, name) => values[name]);
}

function updateLanguage() {
  document.documentElement.lang = language;
  document.title = translate("app.title");
  document.querySelector('meta[name="description"]').content = translate("app.description");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = translate(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    element.innerHTML = translate(element.dataset.i18nHtml);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", translate(element.dataset.i18nAria));
  });
  guessMarkers.querySelectorAll(".guess-marker").forEach((marker) => {
    marker.title = `${language === "es" ? "Intento" : "Guess"}: ${marker.dataset.guess}`;
  });
  document.querySelectorAll(".language-button").forEach((button) => {
    const active = button.dataset.language === language;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  attempts.setAttribute("aria-label", translate("game.attemptsAria"));
  calculatorDisplay.setAttribute("aria-label", translate("calculator.display"));
  renderGameMessages();
  renderCalculator();
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  updateLanguage();
}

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
  marker.dataset.guess = guess;
  marker.style.left = `${((guess - 1) / 99) * 100}%`;
  marker.title = language === "es" ? `Intento: ${guess}` : `Guess: ${guess}`;
  guessMarkers.append(marker);
}

function renderGameMessages() {
  feedback.textContent = translate(gameMessage.feedback, gameMessage.values);
  feedback.className = `feedback${gameMessage.tone ? ` ${gameMessage.tone}` : ""}`;
  mapCaption.textContent = translate(gameMessage.map, gameMessage.values);
}

function setGameMessage(feedbackKey, mapKey, tone = "", values = {}) {
  gameMessage = { feedback: feedbackKey, map: mapKey, tone, values };
  renderGameMessages();
}

function finishGame(won) {
  gameOver = true;
  slider.disabled = true;
  guessButton.disabled = true;
  restartButton.hidden = false;
  if (!won) {
    setGameMessage("game.feedbackLost", "game.mapLost", "high", { number: secretNumber });
  }
}

function startGame() {
  secretNumber = randomNumber();
  guesses = [];
  gameOver = false;
  slider.disabled = false;
  guessButton.disabled = false;
  slider.value = 50;
  guessMarkers.replaceChildren();
  restartButton.hidden = true;
  setGameMessage("game.feedbackStart", "game.mapStart");
  updateVisualization();
  updateAttempts();
}

function formatNumber(number) {
  if (!Number.isFinite(number)) return "0";
  return String(Number.parseFloat(number.toPrecision(12)));
}

function renderCalculator() {
  calculatorDisplay.textContent = calculator.error
    ? translate("calculator.divideByZero")
    : calculator.display;
  calculatorExpression.textContent = calculator.expression;
  calculatorNote.textContent = translate(calculator.note);
}

function clearCalculator() {
  calculator.display = "0";
  calculator.firstOperand = null;
  calculator.operator = null;
  calculator.waitingForOperand = true;
  calculator.expression = "";
  calculator.error = false;
  calculator.note = "calculator.keyboardNote";
  renderCalculator();
}

function showCalculatorError() {
  calculator.display = "0";
  calculator.firstOperand = null;
  calculator.operator = null;
  calculator.waitingForOperand = true;
  calculator.expression = "";
  calculator.error = true;
  calculator.note = "calculator.divideByZero";
  renderCalculator();
}

function appendDigit(digit) {
  if (calculator.waitingForOperand || calculator.error) {
    calculator.display = digit;
    calculator.waitingForOperand = false;
    calculator.error = false;
  } else if (calculator.display.replace("-", "").length < 12) {
    calculator.display = calculator.display === "0" ? digit : calculator.display + digit;
  }
  calculator.note = "calculator.keyboardNote";
  renderCalculator();
}

function appendDecimal() {
  if (calculator.waitingForOperand || calculator.error) {
    calculator.display = "0.";
    calculator.waitingForOperand = false;
    calculator.error = false;
  } else if (!calculator.display.includes(".")) {
    calculator.display += ".";
  }
  calculator.note = "calculator.keyboardNote";
  renderCalculator();
}

function calculate(first, second, operator) {
  switch (operator) {
    case "add":
      return first + second;
    case "subtract":
      return first - second;
    case "multiply":
      return first * second;
    case "divide":
      return second === 0 ? null : first / second;
    default:
      return null;
  }
}

function useOperator(operator) {
  if (calculator.error) clearCalculator();
  const inputValue = Number(calculator.display);

  if (calculator.operator && !calculator.waitingForOperand) {
    const result = calculate(calculator.firstOperand, inputValue, calculator.operator);
    if (result === null) {
      showCalculatorError();
      return;
    }
    calculator.display = formatNumber(result);
    calculator.firstOperand = result;
  } else {
    calculator.firstOperand = inputValue;
  }

  calculator.operator = operator;
  calculator.waitingForOperand = true;
  calculator.expression = `${formatNumber(calculator.firstOperand)} ${operatorSymbol(operator)}`;
  calculator.note = "calculator.keyboardNote";
  renderCalculator();
}

function operatorSymbol(operator) {
  return {
    add: "+",
    subtract: "−",
    multiply: "×",
    divide: "÷",
  }[operator];
}

function useEquals() {
  if (calculator.error || !calculator.operator || calculator.firstOperand === null) return;

  const secondOperand = Number(calculator.display);
  const result = calculate(calculator.firstOperand, secondOperand, calculator.operator);
  if (result === null) {
    showCalculatorError();
    return;
  }

  calculator.expression = `${formatNumber(calculator.firstOperand)} ${operatorSymbol(calculator.operator)} ${formatNumber(secondOperand)} =`;
  calculator.display = formatNumber(result);
  calculator.firstOperand = null;
  calculator.operator = null;
  calculator.waitingForOperand = true;
  calculator.note = "calculator.keyboardNote";
  renderCalculator();
}

function useCalculatorAction(action) {
  switch (action) {
    case "clear":
      clearCalculator();
      break;
    case "sign":
      if (!calculator.error && Number(calculator.display) !== 0) {
        calculator.display = calculator.display.startsWith("-")
          ? calculator.display.slice(1)
          : `-${calculator.display}`;
        calculator.note = "calculator.keyboardNote";
        renderCalculator();
      }
      break;
    case "percent":
      if (!calculator.error) {
        calculator.display = formatNumber(Number(calculator.display) / 100);
        calculator.waitingForOperand = false;
        calculator.note = "calculator.keyboardNote";
        renderCalculator();
      }
      break;
    case "decimal":
      appendDecimal();
      break;
    case "equals":
      useEquals();
      break;
    default:
      useOperator(action);
  }
}

function showMode(mode) {
  const showCalculator = mode === "calculator";
  document.querySelector("#game-view").hidden = showCalculator;
  calculatorView.hidden = !showCalculator;
  document.querySelectorAll(".mode-button").forEach((button) => {
    const active = button.dataset.mode === mode;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

slider.addEventListener("input", updateVisualization);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (gameOver) return;

  const guess = Number(slider.value);
  if (guesses.includes(guess)) {
    setGameMessage("game.feedbackDuplicate", "game.mapStart", "high");
    return;
  }

  guesses.push(guess);
  const isCorrect = guess === secretNumber;
  addGuessMarker(guess, isCorrect);
  updateAttempts();
  orbitCore.classList.remove("bump");
  requestAnimationFrame(() => orbitCore.classList.add("bump"));

  if (isCorrect) {
    const feedbackKey = guesses.length === 1 ? "game.feedbackWinOne" : "game.feedbackWinMany";
    setGameMessage(feedbackKey, "game.mapWin", "won", {
      number: secretNumber,
      count: guesses.length,
    });
    finishGame(true);
    return;
  }

  const isLow = guess < secretNumber;
  setGameMessage(
    isLow ? "game.feedbackLow" : "game.feedbackHigh",
    isLow ? "game.mapHigher" : "game.mapLower",
    isLow ? "low" : "high",
  );

  if (guesses.length === MAX_ATTEMPTS) {
    finishGame(false);
  }
});

restartButton.addEventListener("click", startGame);

document.querySelectorAll(".mode-button").forEach((button) => {
  button.addEventListener("click", () => showMode(button.dataset.mode));
});

document.querySelectorAll(".language-button").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

calculatorKeys.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.calcDigit !== undefined) {
    appendDigit(button.dataset.calcDigit);
  } else if (button.dataset.calcAction) {
    useCalculatorAction(button.dataset.calcAction);
  }
});

document.addEventListener("keydown", (event) => {
  if (calculatorView.hidden) return;
  if (event.key === "Enter" && event.target instanceof Element && event.target.closest("button, a")) return;

  if (/^\d$/.test(event.key)) {
    event.preventDefault();
    appendDigit(event.key);
  } else if (event.key === "." || event.key === ",") {
    event.preventDefault();
    appendDecimal();
  } else if (Object.hasOwn(KEYBOARD_OPERATORS, event.key)) {
    event.preventDefault();
    useOperator(KEYBOARD_OPERATORS[event.key]);
  } else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    useEquals();
  } else if (event.key === "Backspace") {
    event.preventDefault();
    if (!calculator.waitingForOperand && !calculator.error) {
      calculator.display = calculator.display.length <= 1
        || (calculator.display.length === 2 && calculator.display.startsWith("-"))
        ? "0"
        : calculator.display.slice(0, -1);
      renderCalculator();
    }
  } else if (event.key === "Escape") {
    clearCalculator();
  }
});

for (let index = 0; index < MAX_ATTEMPTS; index += 1) {
  const dot = document.createElement("span");
  dot.className = "attempt-dot";
  attemptDots.append(dot);
}

updateLanguage();
startGame();
