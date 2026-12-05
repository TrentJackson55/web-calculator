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

// operator array for logic purposes
let operations = ["+", "-", "*", "/"];
const operate = (operator, op1, op2) => {
    return operator(op1, op2);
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

// define functions that update variables
// 1. display and store op1
// 2. store operator on press
// 3. display and store op2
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
});

del.addEventListener("click", () => {
    let currentLength = displayValue.textContent.length;
    displayValue.textContent = displayValue.textContent.slice(0, currentLength - 1);
});

equals.addEventListener("click", () => {
        let result = operate(operator, operand1, operand2);
        displayValue.textContent = result;
});
