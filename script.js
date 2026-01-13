// Calculator State
let currentValue = '0';
let previousValue = '';
let operation = null;
let shouldResetDisplay = false;

// DOM Elements
const display = document.getElementById('display');
const history = document.getElementById('history');
const themeToggle = document.getElementById('themeToggle');
const modeBtns = document.querySelectorAll('.mode-btn');
const basicButtons = document.querySelector('.basic-buttons');
const scientificButtons = document.querySelector('.scientific-buttons');

// Initialize Calculator
function init() {
    // Number buttons
    document.querySelectorAll('[data-number]').forEach(btn => {
        btn.addEventListener('click', () => {
            handleNumber(btn.dataset.number);
            animateButton(btn);
        });
    });

    // Action buttons
    document.querySelectorAll('[data-action]').forEach(btn => {
        btn.addEventListener('click', () => {
            handleAction(btn.dataset.action);
            animateButton(btn);
        });
    });

    // Mode toggle
    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => toggleMode(btn.dataset.mode));
    });

    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Keyboard support
    document.addEventListener('keydown', handleKeyboard);
}

// Animate button press
function animateButton(btn) {
    btn.classList.add('pressed');
    setTimeout(() => {
        btn.classList.remove('pressed');
    }, 300);
}

// Find button by action or number
function findButton(value, type = 'number') {
    if (type === 'number') {
        return document.querySelector(`[data-number="${value}"]`);
    } else {
        return document.querySelector(`[data-action="${value}"]`);
    }
}

// Handle Number Input
function handleNumber(num) {
    if (shouldResetDisplay) {
        currentValue = num === '.' ? '0.' : num;
        shouldResetDisplay = false;
    } else {
        if (num === '.' && currentValue.includes('.')) return;
        currentValue = currentValue === '0' && num !== '.' ? num : currentValue + num;
    }
    updateDisplay();
}

// Handle Actions
function handleAction(action) {
    switch(action) {
        case 'clear':
            clear();
            break;
        case 'delete':
            deleteLastChar();
            break;
        case 'percent':
            percentage();
            break;
        case 'negate':
            negate();
            break;
        case 'add':
        case 'subtract':
        case 'multiply':
        case 'divide':
            setOperation(action);
            break;
        case 'equals':
            calculate();
            break;
        // Scientific functions
        case 'sin':
            scientificOperation(Math.sin, true);
            break;
        case 'cos':
            scientificOperation(Math.cos, true);
            break;
        case 'tan':
            scientificOperation(Math.tan, true);
            break;
        case 'log':
            scientificOperation(Math.log10);
            break;
        case 'ln':
            scientificOperation(Math.log);
            break;
        case 'sqrt':
            scientificOperation(Math.sqrt);
            break;
        case 'power':
            scientificOperation(x => x * x);
            break;
        case 'exp':
            scientificOperation(Math.exp);
            break;
        case 'factorial':
            factorial();
            break;
        case 'reciprocal':
            scientificOperation(x => 1 / x);
            break;
        case 'pi':
            currentValue = Math.PI.toString();
            updateDisplay();
            shouldResetDisplay = true;
            break;
        case 'e':
            currentValue = Math.E.toString();
            updateDisplay();
            shouldResetDisplay = true;
            break;
    }
}

// Basic Operations
function clear() {
    currentValue = '0';
    previousValue = '';
    operation = null;
    history.textContent = '';
    updateDisplay();
}

function deleteLastChar() {
    if (currentValue.length > 1) {
        currentValue = currentValue.slice(0, -1);
    } else {
        currentValue = '0';
    }
    updateDisplay();
}

function percentage() {
    currentValue = (parseFloat(currentValue) / 100).toString();
    updateDisplay();
}

function negate() {
    currentValue = (parseFloat(currentValue) * -1).toString();
    updateDisplay();
}

function setOperation(op) {
    if (operation !== null && !shouldResetDisplay) {
        calculate();
    }
    previousValue = currentValue;
    operation = op;
    history.textContent = `${formatNumber(currentValue)} ${getOperatorSymbol(op)}`;
    shouldResetDisplay = true;
}

function calculate() {
    if (operation === null || shouldResetDisplay) return;
    
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);
    let result;

    switch(operation) {
        case 'add':
            result = prev + current;
            break;
        case 'subtract':
            result = prev - current;
            break;
        case 'multiply':
            result = prev * current;
            break;
        case 'divide':
            result = current === 0 ? 'Error' : prev / current;
            break;
    }

    currentValue = result.toString();
    history.textContent = `${formatNumber(previousValue)} ${getOperatorSymbol(operation)} ${formatNumber(current)} =`;
    operation = null;
    previousValue = '';
    shouldResetDisplay = true;
    updateDisplay();
}

// Scientific Operations
function scientificOperation(func, useDegrees = false) {
    let value = parseFloat(currentValue);
    
    if (useDegrees) {
        value = value * (Math.PI / 180);
    }
    
    const result = func(value);
    currentValue = result.toString();
    updateDisplay();
    shouldResetDisplay = true;
}

function factorial() {
    let num = parseInt(currentValue);
    if (num < 0 || !Number.isInteger(parseFloat(currentValue))) {
        currentValue = 'Error';
    } else if (num > 170) {
        currentValue = 'Infinity';
    } else {
        let result = 1;
        for (let i = 2; i <= num; i++) {
            result *= i;
        }
        currentValue = result.toString();
    }
    updateDisplay();
    shouldResetDisplay = true;
}

// Helper Functions
function getOperatorSymbol(op) {
    const symbols = {
        'add': '+',
        'subtract': '−',
        'multiply': '×',
        'divide': '÷'
    };
    return symbols[op] || '';
}

function formatNumber(num) {
    const number = parseFloat(num);
    if (isNaN(number)) return num;
    
    if (Math.abs(number) > 999999999 || (Math.abs(number) < 0.000001 && number !== 0)) {
        return number.toExponential(6);
    }
    
    return number.toString();
}

function updateDisplay() {
    const formatted = formatNumber(currentValue);
    display.textContent = formatted;
    display.style.animation = 'none';
    setTimeout(() => {
        display.style.animation = 'fadeIn 0.3s ease';
    }, 10);
}

// Mode Toggle
function toggleMode(mode) {
    modeBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    if (mode === 'scientific') {
        scientificButtons.classList.remove('hidden');
        scientificButtons.style.animation = 'fadeIn 0.5s ease';
    } else {
        scientificButtons.classList.add('hidden');
    }
}

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const icon = themeToggle.querySelector('.theme-icon');
    
    if (document.body.classList.contains('dark-theme')) {
        icon.textContent = '☀️';
    } else {
        icon.textContent = '🌙';
    }
    
    icon.style.animation = 'rotate 0.5s ease';
    setTimeout(() => {
        icon.style.animation = '';
    }, 500);
}

// Keyboard Support
function handleKeyboard(e) {
    let btn;
    
    // Numbers and decimal
    if (e.key >= '0' && e.key <= '9') {
        handleNumber(e.key);
        btn = findButton(e.key, 'number');
    } else if (e.key === '.') {
        handleNumber(e.key);
        btn = findButton(e.key, 'number');
    }
    // Enter or Equals
    else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
        btn = findButton('equals', 'action');
    }
    // Escape - Clear
    else if (e.key === 'Escape') {
        clear();
        btn = findButton('clear', 'action');
    }
    // Backspace - Delete
    else if (e.key === 'Backspace') {
        e.preventDefault();
        deleteLastChar();
        btn = findButton('delete', 'action');
    }
    // Addition
    else if (e.key === '+') {
        setOperation('add');
        btn = findButton('add', 'action');
    }
    // Subtraction
    else if (e.key === '-') {
        setOperation('subtract');
        btn = findButton('subtract', 'action');
    }
    // Multiplication
    else if (e.key === '*') {
        setOperation('multiply');
        btn = findButton('multiply', 'action');
    }
    // Division
    else if (e.key === '/') {
        e.preventDefault();
        setOperation('divide');
        btn = findButton('divide', 'action');
    }
    // Percentage
    else if (e.key === '%') {
        percentage();
        btn = findButton('percent', 'action');
    }
    
    // Animate the button if found
    if (btn) {
        animateButton(btn);
    }
}

// Initialize on load
init();