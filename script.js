const form = document.querySelector("#calculator-form");
const firstNumberInput = document.querySelector("#first-number");
const secondNumberInput = document.querySelector("#second-number");
const operationInput = document.querySelector("#operation");
const operatorDisplay = document.querySelector("#operator-display");
const resultOutput = document.querySelector("#result");
const resultValue = resultOutput.querySelector(".result__value");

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
