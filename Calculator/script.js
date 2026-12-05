let expression = "";

function append(value) {
    if (expression.length >= 40) return;

    if (expression === "Error") expression = "";

    expression += value;
    updateDisplay();
}

function updateDisplay() {
    document.getElementById("expression").textContent =
        expression.replace(/\*/g, "×").replace(/\//g, "÷");

    document.getElementById("result").value =
        expression || "0";
}

function clearDisplay() {
    expression = "";
    updateDisplay();
}

function deleteLast() {
    if (expression === "Error") {
        expression = "";
    } else {
        expression = expression.slice(0, -1);
    }
    updateDisplay();
}

function calculate() {
    try {
        if (!expression || !/^[0-9+\-*/.() ]+$/.test(expression))
            return;

        const result = Function('"use strict";return (' + expression + ')')();

        if (!Number.isFinite(result)) throw Error();

        expression = String(Number(result.toPrecision(12)));

        document.getElementById("expression").textContent = "Result";
        document.getElementById("result").value = expression;
    } catch {
        expression = "Error";
        document.getElementById("expression").textContent = "";
        document.getElementById("result").value = "Error";
    }
}

// Keyboard support
document.addEventListener("keydown", function(e) {
    if ("0123456789+-*/.".includes(e.key) && e.key.length === 1) {
        append(e.key);
    } else if (e.key === "Enter" || e.key === "=") {
        calculate();
    } else if (e.key === "Backspace") {
        deleteLast();
    } else if (e.key === "Escape") {
        clearDisplay();
    }
});
