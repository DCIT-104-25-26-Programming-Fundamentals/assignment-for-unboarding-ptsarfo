const readlineSync = require('readline-sync');

function calculatePrime(number) {
    if (number < 2) {
        return false;
    }

    for (let divisor = 2; divisor * divisor <= number; divisor++) {
        if (number % divisor === 0) {
            return false;
        }
    }

    return true;
}

function main() {
    const number = readlineSync.questionInt('Enter a number: ');

    if (calculatePrime(number)) {
        console.log(`${number} is a prime number.`);
    } else {
        console.log(`${number} is NOT a prime number.`);
    }
}

main();
