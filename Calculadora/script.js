const resultado = document.getElementById("resultado");
let currentInput = "";
let firstValue = null;
let operator = "";

const buttons = document.querySelectorAll(".container button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value || button.textContent;

        if (button.classList.contains("number")) {
            if (value === "," && currentInput.includes(",")) return;
            currentInput += value;
            resultado.textContent = currentInput;
        } else if (button.classList.contains("symbol")) {
            if (value === "AC") {
                currentInput = "";
                firstValue = null;
                operator = "";
                resultado.textContent = "0";
            } else if (value === "=") {
                if (firstValue !== null && operator && currentInput !== "") {
                    resultado.textContent = calcular(firstValue, currentInput, operator);
                    currentInput = resultado.textContent;
                    firstValue = null;
                    operator = "";
                }
            } else if (value === "±") {
                if (currentInput !== "") {
                    currentInput = currentInput.startsWith("-") ? currentInput.slice(1) : "-" + currentInput;
                    resultado.textContent = currentInput;
                }
            } else if (value === "%") {
                if (currentInput !== "") {
                    currentInput = (parseFloat(currentInput.replace(",", ".")) / 100).toString();
                    resultado.textContent = currentInput;
                }
            } else {
                if (currentInput !== "") {
                    firstValue = currentInput;
                    operator = value;
                    currentInput = "";
                }
            }
        }
    });
});

function calcular(a, b, op) {
    a = parseFloat(a.replace(",", "."));
    b = parseFloat(b.replace(",", "."));
    switch(op) {
        case "+": return (a + b).toString();
        case "-": return (a - b).toString();
        case "X": return (a * b).toString();
        case "÷": return (a / b).toString();
        default: return b;
    }
}