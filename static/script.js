let currentNumber = '';
let firstNumber = null;
let operation = null;
let shouldResetDisplay = false;

const display = document.getElementById('display');
const resultDiv = document.getElementById('result');

function appendNumber(number) {
    if (shouldResetDisplay) {
        display.value = '';
        shouldResetDisplay = false;
    }
    
    if (number === '.' && display.value.includes('.')) {
        return;
    }
    
    if (display.value === '0' && number !== '.') {
        display.value = number;
    } else {
        display.value += number;
    }
    currentNumber = display.value;
}

function setOperation(op) {
    if (display.value === '' || display.value === '.') {
        return;
    }
    
    if (firstNumber !== null && operation !== null && !shouldResetDisplay) {
        calculate();
    }
    
    firstNumber = parseFloat(display.value);
    operation = op;
    shouldResetDisplay = true;
    resultDiv.textContent = `${firstNumber} ${op === '*' ? '×' : op}`;
}

function clearDisplay() {
    display.value = '';
    currentNumber = '';
    firstNumber = null;
    operation = null;
    shouldResetDisplay = false;
    resultDiv.textContent = '';
}

async function calculate() {
    if (firstNumber === null || operation === null) {
        return;
    }
    
    const secondNumber = parseFloat(display.value);
    
    if (isNaN(secondNumber)) {
        alert('Por favor ingrese un número válido');
        return;
    }
    
    try {
        const response = await fetch('/calculate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                num1: firstNumber,
                num2: secondNumber,
                operation: operation
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            display.value = data.result.toString();
            resultDiv.textContent = `${data.expression} = ${data.result}`;
            currentNumber = display.value;
            firstNumber = null;
            operation = null;
            shouldResetDisplay = true;
        } else {
            alert('Error: ' + data.error);
            clearDisplay();
        }
    } catch (error) {
        alert('Error al realizar el cálculo: ' + error.message);
        clearDisplay();
    }
}

// Permitir entrada desde el teclado
document.addEventListener('keydown', function(event) {
    if (event.key >= '0' && event.key <= '9') {
        appendNumber(event.key);
    } else if (event.key === '.') {
        appendNumber('.');
    } else if (event.key === '+' || event.key === '-') {
        setOperation(event.key);
    } else if (event.key === '*') {
        setOperation('*');
    } else if (event.key === '/') {
        event.preventDefault();
        setOperation('/');
    } else if (event.key === 'Enter' || event.key === '=') {
        event.preventDefault();
        calculate();
    } else if (event.key === 'Escape' || event.key === 'c' || event.key === 'C') {
        clearDisplay();
    } else if (event.key === 'Backspace') {
        display.value = display.value.slice(0, -1);
        currentNumber = display.value;
    }
});

