const result = document.getElementById("result");
const expression = document.getElementById("expression");
const buttons = document.querySelectorAll(".btn");
const historyBox = document.getElementById("history");
const historyList = document.getElementById("historyList");
const historyBtn = document.getElementById("historyBtn");

let current = "0";
let previous = "";
let operator = "";
let newNumber = false;
let history = [];

const signs = {
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷"
};

function show() {
  let text = current;

  if (operator !== "") {
    text = previous + signs[operator];
    if (!newNumber) {
      text += current;
    }
  }

  if (operator !== "" || !newNumber) {
    expression.textContent = "";
  }

  result.textContent = text;

  if (text.length > 7) {
    result.classList.add("small");
  } else {
    result.classList.remove("small");
  }
}

function addNumber(num) {
  if (newNumber || current === "0" || current === "Xato") {
    current = num;
    newNumber = false;
  } else if (current.length < 12) {
    current += num;
  }
  show();
}

function addDot() {
  if (newNumber || current === "Xato") {
    current = "0";
    newNumber = false;
  }
  if (!current.includes(".")) {
    current += ".";
  }
  show();
}

function chooseOperator(op) {
  if (current === "Xato") {
    return;
  }
  if (operator !== "" && !newNumber) {
    calculate();
    if (current === "Xato") {
      return;
    }
  }
  previous = current;
  operator = op;
  newNumber = true;
  show();
}

function calculate() {
  if (operator === "" || newNumber) {
    return;
  }

  const a = Number(previous);
  const b = Number(current);
  let answer = 0;

  if (operator === "+") {
    answer = a + b;
  } else if (operator === "-") {
    answer = a - b;
  } else if (operator === "*") {
    answer = a * b;
  } else if (operator === "/") {
    if (b === 0) {
      expression.textContent = "0 ga bo‘lib bo‘lmaydi!";
      current = "Xato";
      operator = "";
      newNumber = true;
      show();
      return;
    }
    answer = a / b;
  }

  const text = previous + signs[operator] + current;
  current = String(parseFloat(answer.toFixed(10)));
  expression.textContent = text;
  operator = "";
  newNumber = true;
  addHistory(text + " = " + current);
  show();
}

function clearAll() {
  current = "0";
  previous = "";
  operator = "";
  newNumber = false;
  expression.textContent = "";
  show();
}

function deleteLast() {
  if (current === "Xato") {
    return;
  }
  if (operator !== "" && newNumber) {
    operator = "";
    current = previous;
    newNumber = false;
    show();
    return;
  }
  if (newNumber) {
    return;
  }
  current = current.slice(0, -1);
  if (current === "" || current === "-") {
    current = "0";
    if (operator !== "") {
      newNumber = true;
    }
  }
  show();
}

function changeSign() {
  if (current === "0" || current === "Xato") {
    return;
  }
  if (current.startsWith("-")) {
    current = current.slice(1);
  } else {
    current = "-" + current;
  }
  show();
}

function percent() {
  if (current === "Xato") {
    return;
  }
  current = String(Number(current) / 100);
  show();
}

function addHistory(item) {
  history.unshift(item);
  showHistory();
}

function showHistory() {
  historyList.innerHTML = "";

  if (history.length === 0) {
    historyList.innerHTML = "<li>Hali hisob yo‘q</li>";
    return;
  }

  for (let i = 0; i < history.length; i++) {
    const li = document.createElement("li");
    li.textContent = history[i];
    historyList.appendChild(li);
  }
}

function press(value) {
  if ("0123456789".includes(value)) {
    addNumber(value);
  } else if (value === ".") {
    addDot();
  } else if (value === "+" || value === "-" || value === "*" || value === "/") {
    chooseOperator(value);
  } else if (value === "=") {
    calculate();
  } else if (value === "AC") {
    clearAll();
  } else if (value === "back") {
    deleteLast();
  } else if (value === "+/-") {
    changeSign();
  } else if (value === "%") {
    percent();
  }
}

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    press(button.dataset.value);
  });
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    press("=");
  } else if (e.key === "Backspace") {
    press("back");
  } else if (e.key === "Escape") {
    press("AC");
  } else if (e.key === ",") {
    press(".");
  } else if (e.key.length === 1 && "0123456789.+-*/%=".includes(e.key)) {
    press(e.key);
  }
});

historyBtn.addEventListener("click", function () {
  historyBox.classList.toggle("open");
});

showHistory();
