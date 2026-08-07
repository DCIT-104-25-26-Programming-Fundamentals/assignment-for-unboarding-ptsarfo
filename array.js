const readlineSync = require('readline-sync');

function calculateSum(numbers) {
    let sum = 0;
    for (let index = 0; index < numbers.length; index++) {
        sum += numbers[index];
    }
    return sum;
}

function calculateAverage(numbers) {
    return calculateSum(numbers) / numbers.length;
}

function calculateMax(numbers) {
    let highest = numbers[0];
    for (let index = 1; index < numbers.length; index++) {
        if (numbers[index] > highest) {
            highest = numbers[index];
        }
    }
    return highest;
}

function calculateMin(numbers) {
    let lowest = numbers[0];
    for (let index = 1; index < numbers.length; index++) {
        if (numbers[index] < lowest) {
            lowest = numbers[index];
        }
    }
    return lowest;
}

function main() {
    const count = readlineSync.questionInt('How many numbers? ');

    if (count <= 0) {
        console.log('Error: N must be a positive integer.');
        return;
    }

    const numbers = [];
    for (let index = 0; index < count; index++) {
        numbers.push(readlineSync.questionInt(`Enter number ${index + 1}: `));
    }

    console.log();
    console.log('Results:');
    console.log(`Sum:     ${calculateSum(numbers)}`);
    console.log(`Average: ${calculateAverage(numbers)}`);
    console.log(`Maximum: ${calculateMax(numbers)}`);
    console.log(`Minimum: ${calculateMin(numbers)}`);
}

main();
