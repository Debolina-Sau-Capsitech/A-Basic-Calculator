const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
const historyContainer = document.getElementById("history-list");
const menuBtn = document.getElementById("menu-btn");
const historyPanel = document.getElementById("history-panel");
const validInputs = ['0','1','2','3','4','5','6','7','8','9','.','+','-','*','/','%'];

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent.trim();

        if (value === "=") {
            addToHistory(display.value);  
            calculateResult();
        } else if (value === "C") {
            clearDisplay();
        } else if (value === "❌") {
            deleteLast();
        } else if (value === "+/-") {
            toggleSign();
        } else if (validInputs.includes(value)) {
            display.value += value;
        }
    });
});


function calculateResult() {
    const expression = display.value;

    let operator;
    if (expression.includes("+")) {
        operator = "+";
    } else if (expression.includes("-")) {
        operator = "-";
    } else if (expression.includes("*")) {
        operator = "*";
    } else if (expression.includes("/")) {
        operator = "/";
    } else if (expression.includes("%")) {
        operator = "%";
    } else {
        display.value = "Error";
        return;
    }

    const parts = expression.split(operator);
    if (parts.length !== 2) {
        display.value = "Error";
        return;
    }

    const num1 = parseFloat(parts[0]);
    const num2 = parseFloat(parts[1]);

    let result;
    if (operator === "+") {
        result = num1 + num2;
    } else if (operator === "-") {
        result = num1 - num2;
    } else if (operator === "*") {
        result = num1 * num2;
    } else if (operator === "/") {
        if (num2 === 0) {
            display.value = "∞";
            return;
        }
        result = num1 / num2;
    } else if (operator === "%") {
        result = num1 % num2;
    }

    display.value = result;
}


function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);      
}

function toggleSign() {
    if (display.value.startsWith("-")) {
        display.value = display.value.slice(1);
    } else {
        display.value = "-" + display.value; 
    }
}

function addToHistory(expression) {
    if (expression === "" || expression === null || expression === undefined) return;


    const item = document.createElement("li");
    item.className = "history-item cursor-pointer p-2 hover:bg-gray-200";
    item.textContent = expression;
    item.addEventListener("click", () => {
        display.value = expression;
    });
    historyContainer.appendChild(item);
}

menuBtn.addEventListener("click", () => {
    historyPanel.classList.toggle("-translate-x-full");
});
