// Variables to store the display element and current calculation
const currentDisplay = document.getElementById('current');
const historyDisplay = document.getElementById('history');

let calculation = ""; // To store the string like "5+5"

// 1. Function to add numbers and operators to the screen
function appendNumber(value) {
    if (currentDisplay.innerText === "0") {
        currentDisplay.innerText = value;
    } else {
        currentDisplay.innerText += value;
    }
}

function appendOperator(operator) {
    // Add the current number and the operator to the history
    calculation = currentDisplay.innerText + " " + operator + " ";
    historyDisplay.innerText = calculation;
    currentDisplay.innerText = "0"; // Reset main screen for next number
}

// 2. Function to clear everything
function clearDisplay() {
    currentDisplay.innerText = "0";
    historyDisplay.innerText = "";
    calculation = "";
}

// 3. Function to delete the last character
function deleteLast() {
    if (currentDisplay.innerText.length > 1) {
        currentDisplay.innerText = currentDisplay.innerText.slice(0, -1);
    } else {
        currentDisplay.innerText = "0";
    }
}

// 4. Function to do the math
function calculate() {
    try {
        // Combine history and current number
        let finalExpression = calculation + currentDisplay.innerText;

        // Use eval() to solve the math (Simplest way for beginners)
        let result = eval(finalExpression);

        // Show result on screen
        currentDisplay.innerText = result;
        historyDisplay.innerText = "";
        calculation = "";
    } catch (error) {
        currentDisplay.innerText = "Error";
    }
}
