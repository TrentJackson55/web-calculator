//instantiate queryselectors
const displayValue = document.querySelector("#display-value");
const allClear = document.querySelector("#all-clear");
const equals = document.querySelector("#equals");
const del = document.querySelector("#del");
const numKeys = document.querySelectorAll(".number");
const operatorElements = document.querySelectorAll(".operator");

//define operand and operator variables, operate function
let operand1 = "";
let operand2 = "";
let operator = "";
let operatorPressed = false;
let resultShowing = false;
let result = 0;

// operator array for logic purposes
//let operations = ["+", "-", "*", "/"];
const operate = (operation, op1, op2) => {
    op1 = +op1;
    op2 = +op2;
    
    switch (operation) {
        case "+":
            return add(op1, op2);
        case "-":
            return subtract(op1, op2);
        case "*":
            return multiply(op1, op2);
        case "/":
            return divide(op1, op2);
    }
}

// define arithmetic functions
const add = (op1, op2) => op1 + op2;
const subtract = (op1, op2) => op1 - op2;
const multiply = (op1, op2) => op1 * op2;
const divide = (op1, op2) => {
    if (op2 <= 0) {
        alert("Can't divide by zero!")
    } else {
        return op1 / op2;
    }
};

const clear = () => {
    displayValue.textContent = "";
    operatorPressed = false;
    resultShowing = false;
    operand1 = "";
    operand2 = "";
    operator = "";
}

// define functions that update variables
// 1. display and store op1 x
// 2. store operator on press x
// 3. display and store op2 x
// 4. equals pressed, run operate function print result



// implement event listeners for digit buttons
numKeys.forEach(button => {  
    button.addEventListener("click", (button) => {

        if (operatorPressed) {    
            displayValue.textContent += button.target.textContent;
            operand2 += button.target.textContent;
        } else {
            displayValue.textContent += button.target.textContent;
            operand1 += button.target.textContent;
        }

    });
})  

// implement operator event listeners
operatorElements.forEach(button => {
    button.addEventListener("click", (button) => {
        operator = button.target.textContent;
        operatorPressed = true;
        displayValue.textContent = "";
    });
})

allClear.addEventListener("click", () => {
    displayValue.textContent = "";
    operatorPressed = false;
    resultShowing = false;
    operand1 = "";
    operand2 = "";
    operator = "";
    result = 0;

});

del.addEventListener("click", () => {
    let currentLength = displayValue.textContent.length;
    displayValue.textContent = displayValue.textContent.slice(0, currentLength - 1);
});

equals.addEventListener("click", () => {
    result = operate(operator, operand1, operand2);
    displayValue.textContent = result;
    resultShowing = true;
});
