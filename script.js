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

// implement event listeners for digit buttons
numKeys.forEach(button => {
  
    button.addEventListener("click", (button) => {
            displayValue.textContent += button.target.textContent;
    });
})  


// implement operator event listeners
operatorElements.forEach(button => {

    button.addEventListener("click", (button) => {
        displayValue.textContent += button.target.textContent;
    });
})

allClear.addEventListener("click", (button) => {
    displayValue.textContent = "";
});

del.addEventListener("click", (button) => {
    let currentLength = displayValue.textContent.length;
    displayValue.textContent = displayValue.textContent.slice(0, currentLength - 1);
});