let displayvalue = '';
let currentOperation = null;
let firstOperand = null;

function appendnumber(number) {
    displayvalue += number;
    updateDisplay();
}


function setOperator(operator) {
    if (currentOperation !== null) {
        evaluate();
    }
    firstOperand = parseFloat(displayvalue);
    currentOperation = operator;
    displayvalue = '';
}

function calculate() {
    if (currentOperation === null || displayvalue === '') return;

    const secondOperand = parseFloat(displayvalue);
    switch (currentOperation) {
        case '+':
            displayvalue = (firstOperand + secondOperand).toString();
            break;
        case '-':
            displayvalue = (firstOperand - secondOperand).toString();
            break;
        case '*':
            displayvalue = (firstOperand * secondOperand).toString();
            break;
        case '/':
            displayvalue = (firstOperand / secondOperand).toString();
            break;
    }
    currentOperation = null;
    updateDisplay();
}


function clearDisplay() {
    displayvalue = '';
    currentOperation = null;
    firstOperand = null;
    updateDisplay();
}
function updateDisplay() {
    document.getElementById('calc-display').value = displayvalue;
}
