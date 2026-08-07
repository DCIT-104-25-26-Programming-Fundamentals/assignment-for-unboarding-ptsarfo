const readlineSync = require('readline-sync');

function add(a, b) {
    return a + b;
}


function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return null;
    }
    return a / b;
}

function modulus(a, b) {
    if (b === 0) {
        return null;
    }
    return a % b;
}

function exponentiate(a, b) {
    return a ** b;
}

function printMenu() {
    console.log('============================');
    console.log('     SIMPLE CALCULATOR');
    console.log('============================');
    console.log('1. Addition');
    console.log('2. Subtraction');
    console.log('3. Multiplication');
    console.log('4. Division');
    console.log('5. Modulus');
    console.log('6. Exponentiation');
    console.log('7. Quit');
}

function main() {
    while (true) {
        printMenu();
        const option = readlineSync.questionInt('Select an operation (1-7): ');

        if (option === 7) {
            console.log();
            console.log('Goodbye!');
            break;
        }

        if (option < 1 || option > 6) {
            console.log();
            console.log('Error: invalid choice. Please enter 1-7.');
            console.log();
            continue;
        }

        const a = readlineSync.questionFloat('Enter first number : ');
        const b = readlineSync.questionFloat('Enter second number: ');

        let symbol;
        let result;

        if (option === 1) {
            symbol = '+';
            result = add(a, b);
        } else if (option === 2) {
            symbol = '-';
            result = subtract(a, b);
        } else if (option === 3) {
            symbol = '*';
            result = multiply(a, b);
        } else if (option === 4) {
            symbol = '/';
            result = divide(a, b);
        } else if (option === 5) {
            symbol = '%';
            result = modulus(a, b);
        } else {
            symbol = '**';
            result = exponentiate(a, b);
        }

        if (result === null) {
            console.log();
            console.log('Error: Cannot divide by zero.');
            console.log();
            continue;
        }

        console.log(`Result: ${a.toFixed(2)} ${symbol} ${b.toFixed(2)} = ${result.toFixed(2)}`);
        console.log();
    }
}

main();
