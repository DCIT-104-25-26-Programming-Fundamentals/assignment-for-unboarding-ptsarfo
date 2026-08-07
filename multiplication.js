const readlineSync = require('readline-sync');

function printTable(baseNum) {
    console.log(`Multiplication Table for ${baseNum}:`);
    for (let factor = 1; factor <= 12; factor++) {
        const factorStr = String(factor).padStart(2, ' ');
        console.log(`${baseNum} x ${factorStr} = ${baseNum * factor}`);
    }
}

function printTablesUpTo(maxNum) {
    for (let row = 1; row <= maxNum; row++) {
        printTable(row);
        if (row < maxNum) {
            console.log('---------------------------');
        }
    }
}

function main() {
    console.log('Multiplication Table Generator');
    console.log('1. Single Table');
    console.log('2. Tables from 1 to N');
    const option = readlineSync.questionInt('Enter your choice: ');
    console.log();

    if (option === 1) {
        const baseNum = readlineSync.questionInt('Enter a number: ');
        console.log();
        printTable(baseNum);
    } else if (option === 2) {
        const maxNum = readlineSync.questionInt('Enter N: ');
        console.log();

        if (maxNum <= 0) {
            console.log('Error: N must be a positive integer.');
            return;
        }

        printTablesUpTo(maxNum);
    } else {
        console.log('Invalid choice.');
    }
}

main();
