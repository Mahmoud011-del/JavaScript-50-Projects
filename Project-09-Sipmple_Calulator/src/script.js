let firstNumber;
let operator;
let secondNumber;
let result;

const show_display = document.getElementById("show-display");
const clear = document.getElementById("clear");
const backspace = document.getElementById("backspace");
const percentage = document.getElementById("percentage");
const numbers = document.getElementsByClassName("number");
const equal = document.getElementById("equal");
const operators = document.getElementsByClassName("operator");

for (let i = 0; i < operators.length; i++) {
  operators[i].addEventListener("click", function () {
    firstNumber = Number(show_display.textContent);
    operator = this.getAttribute("data-operator");

    show_display.textContent += operator;
  });
}

for (let i = 0; i < numbers.length; i++) {
  numbers[i].addEventListener("click", function () {
    const value = this.textContent;

    if (show_display.textContent === "0") {
      show_display.textContent = value;
    } else {
      show_display.textContent += value;
    }

    if (operator) {
      const parts = show_display.textContent.split(operator);
      secondNumber = Number(parts[1]);
    }
  });
}

equal.addEventListener("click", function () {
  if (firstNumber === undefined || secondNumber === undefined || !operator) {
    return;
  }

  switch (operator) {
    case "*":
      result = firstNumber * secondNumber;
      break;

    case "+":
      result = firstNumber + secondNumber;
      break;

    case "-":
      result = firstNumber - secondNumber;
      break;

    case "/":
      result = secondNumber === 0 ? "Error" : firstNumber / secondNumber;
      break;

    case "%":
      result = firstNumber % secondNumber;
      break;

    default:
      result = "Invalid Operator";
  }
  result = result.toFixed(2);
  show_display.textContent = result;

  firstNumber = undefined;
  secondNumber = undefined;
  operator = undefined;
});

clear.addEventListener("click", function () {
  show_display.textContent = "0";
  firstNumber = undefined;
  secondNumber = undefined;
  operator = undefined;
});

backspace.addEventListener("click", function () {
  show_display.textContent = show_display.textContent.slice(0, -1);

  if (show_display.textContent === "") {
    show_display.textContent = "0";
  }
});
