const readlineSync = require('readline-sync');

function printFibonacci(terms) {
    if (terms <= 0) {
        console.log('Error: number of terms must be a positive integer.');
        return;
    }

    let previous = 0;
    let current = 1;
    const sequence = [];

    for (let i = 0; i < terms; i++) {
        sequence.push(previous);
        const next = previous + current;
        previous = current;
        current = next;
    }

    console.log(`Fibonacci sequence: ${sequence.join(' ')}`);
}

function calculateFibonacci(number) {
    if (number < 0) {
        return false;
    }

    let previous = 0;
    let current = 1;

    while (previous <= number) {
        if (previous === number) {
            return true;
        }

        const next = previous + current;
        previous = current;
        current = next;
    }

    return false;
}

function main() {
    const terms = readlineSync.questionInt('How many terms? ');
    printFibonacci(terms);

    console.log();

    const number = readlineSync.questionInt('Enter a number to check: ');
    if (calculateFibonacci(number)) {
        console.log(`${number} is a Fibonacci number.`);
    } else {
        console.log(`${number} is NOT a Fibonacci number.`);
    }
}

main();
