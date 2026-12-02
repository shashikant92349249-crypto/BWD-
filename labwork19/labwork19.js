const display = document.getElementById("display");
const keys = document.querySelectorAll(".key");

keys.forEach((key) => {
    key.addEventListener("click", () => {
        const value = key.value;

        if (value === "C") {
            display.value = "";
            return;
        }

        if (value === "=") {
            try {
                if (display.value === "") {
                    return;
                }

                display.value = String(calculate(display.value));
            } catch (error) {
                display.value = "Error";
            }
            return;
        }

        if (display.value === "Error") {
            display.value = "";
        }

        display.value += value;
    });
});

function calculate(expression) {
    if (!/^(?:\d+\.?\d*|\.\d+)(?:[+\-*\/](?:\d+\.?\d*|\.\d+))*$/.test(expression)) {
        throw new Error("Invalid expression");
    }

    const numbers = expression.match(/\d+\.?\d*|\.\d+/g).map(Number);
    const operators = expression.match(/[+\-*\/]/g) || [];

    for (let index = 0; index < operators.length;) {
        if (operators[index] === "*" || operators[index] === "/") {
            const left = numbers[index];
            const right = numbers[index + 1];
            numbers[index] = operators[index] === "*" ? left * right : left / right;
            numbers.splice(index + 1, 1);
            operators.splice(index, 1);
        } else {
            index++;
        }
    }

    let result = numbers[0];
    operators.forEach((operator, index) => {
        result = operator === "+" ? result + numbers[index + 1] : result - numbers[index + 1];
    });

    if (!Number.isFinite(result)) {
        throw new Error("Invalid result");
    }

    return result;
}
