const form = document.querySelector("#calculator-form");
const firstNumberInput = document.querySelector("#first-number");
const secondNumberInput = document.querySelector("#second-number");
const operationInput = document.querySelector("#operation");
const operatorDisplay = document.querySelector("#operator-display");
const resultOutput = document.querySelector("#result");
const resultValue = resultOutput.querySelector(".result__value");
const themeToggle = document.querySelector("#theme-toggle");
const themeToggleIcon = themeToggle.querySelector(".theme-toggle__icon");
const brightnessControl = document.querySelector("#brightness-control");

const savedBrightness = localStorage.getItem("1st-calc-brightness");
setBrightness(savedBrightness ?? "100");

brightnessControl.addEventListener("input", () => {
  setBrightness(brightnessControl.value);
  localStorage.setItem("1st-calc-brightness", brightnessControl.value);
});

function setBrightness(brightness) {
  const validBrightness = Math.min(150, Math.max(50, Number(brightness) || 100));
  brightnessControl.value = validBrightness;
  document.documentElement.style.setProperty("--brightness", `${validBrightness}%`);
  brightnessControl.setAttribute("aria-valuetext", `${validBrightness}% brightness`);
}

const savedTheme = localStorage.getItem("1st-calc-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
  ? "dark"
  : "light";

setTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : preferredTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  localStorage.setItem("1st-calc-theme", nextTheme);
});

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggleIcon.textContent = isDark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
}

const operatorSymbols = {
  add: "+",
  subtract: "−",
  multiply: "×",
  divide: "÷",
  modulus: "%",
  exponent: "^",
  floor: "//",
  average: "avg",
  "power-b": "^",
};

const operations = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => a / b,
  modulus: (a, b) => a % b,
  exponent: (a, b) => a ** b,
  floor: (a, b) => Math.floor(a / b),
  average: (a, b) => (a + b) / 2,
  "power-b": (a, b) => a ** b,
};

operationInput.addEventListener("change", () => {
  operatorDisplay.textContent = operatorSymbols[operationInput.value];
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const a = firstNumberInput.valueAsNumber;
  const b = secondNumberInput.valueAsNumber;
  const operation = operationInput.value;

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    showError("Enter a valid number in both fields.");
    return;
  }

  if (["divide", "modulus", "floor"].includes(operation) && b === 0) {
    showError("Division by zero is not allowed.");
    return;
  }

  const result = operations[operation](a, b);
  if (!Number.isFinite(result)) {
    showError("That calculation does not have a finite result.");
    return;
  }

  resultOutput.classList.remove("is-error");
  resultValue.textContent = Number(result.toPrecision(12)).toString();
});

function showError(message) {
  resultOutput.classList.add("is-error");
  resultValue.textContent = message;
}
