const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");

function calculate(operation) {

    if (num1.value === "" || num2.value === "") {
        result.textContent = "Please enter both numbers";
        return;
    }

    let a = Number(num1.value);
    let b = Number(num2.value);
    let answer;

    if (operation === "add") {
        answer = a + b;
    }
    else if (operation === "subtract") {
        answer = a - b;
    }
    else if (operation === "multiply") {
        answer = a * b;
    }
    else if (operation === "divide") {

        if (b === 0) {
            result.textContent = "Cannot divide by zero";
            return;
        }

        answer = a / b;
    }

    result.textContent = "Result: " + answer;
}

document.getElementById("add").addEventListener(
    "click", () => calculate("add")
);

document.getElementById("subtract").addEventListener(
    "click", () => calculate("subtract")
);

document.getElementById("multiply").addEventListener(
    "click", () => calculate("multiply")
);

document.getElementById("divide").addEventListener(
    "click", () => calculate("divide")
);
