const display = document.getElementById("display");
const numberButtons = document.querySelectorAll(".number");
const operateButtons = document.querySelectorAll(".operator");
const clearButton = document.querySelector("#clear");
const equalsButton = document.querySelector("#equals");
const deleteButton = document.querySelector("#delete");

document.addEventListener("keydown", (e) => {
  if (/^[0-9]$/.test(e.key)) {
    display.innerText += e.key;
  } else if (e.key == "+") {
    firstNumber = display.innerText;
    currentOperator = operator.innerText;
    display.innerText = "";
  }
  e;
});

let firstNumber = 0;
let secondNumber = 0;
let currentOperator = null;
let resultDisplayed = false;

function operate(operator, a, b) {
  switch (operator) {
    case "*":
      return multiply(a, b);
      break;
    case "/":
      return divide(a, b);
      break;
    case "+":
      return add(a, b);
      break;
    case "-":
      return subtract(a, b);
      break;
    default:
      return "Error";
      break;
  }
}

function add(a, b) {
  return parseInt(a) + parseInt(b);
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b == 0) {
    alert("No se puede dividir por 0.");
  }
  return a / b;
}

function generateEventListeners() {
  numberButtons.forEach((number) => {
    number.addEventListener("click", (e) => {
      if (
        display.textContent == "NaN" ||
        display.textContent == "Error" ||
        display.textContent == "Infinity" ||
        resultDisplayed
      ) {
        resultDisplayed = false;
        display.innerText = "";
        display.innerText += number.innerText;
      } else {
        display.innerText += number.innerText;
      }
    });
  });

  operateButtons.forEach((operator) => {
    operator.addEventListener("click", (e) => {
      firstNumber = display.innerText;
      currentOperator = operator.innerText;
      display.innerText = "";
    });
  });

  equalsButton.addEventListener("click", () => {
    secondNumber = display.innerText;
    const result = operate(currentOperator, firstNumber, secondNumber);
    display.innerText = result;
    resultDisplayed = true;
    return result;
  });

  clearButton.addEventListener("click", () => {
    display.innerText = "";
    firstNumber = 0;
    secondNumber = 0;
    currentOperator = null;
  });

  deleteButton.addEventListener("click", () => {
    display.textContent = display.textContent.slice(0, -1);
  });
}
generateEventListeners();
