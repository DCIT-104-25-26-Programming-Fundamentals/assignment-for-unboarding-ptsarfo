const readlineSync = require('readline-sync');

function readMatrix(numRows) {
    const matrix = [];
    for (let row = 0; row < numRows; row++) {
        const line = readlineSync.question(`Enter row ${row + 1}: `);
        matrix.push(line.trim().split(/\s+/).map(Number));
    }
    return matrix;
}

function printMatrix(matrix) {
    const numCols = matrix[0].length;
    const widths = new Array(numCols).fill(0);

    for (let row = 0; row < matrix.length; row++) {
        for (let col = 0; col < numCols; col++) {
            const length = String(matrix[row][col]).length;
            if (length > widths[col]) {
                widths[col] = length;
            }
        }
    }

    for (let row = 0; row < matrix.length; row++) {
        const cells = [];
        for (let col = 0; col < numCols; col++) {
            cells.push(String(matrix[row][col]).padStart(widths[col]));
        }
        console.log(cells.join('  '));
    }
}

function transposeMatrix(matrix) {
    const numRows = matrix.length;
    const numCols = matrix[0].length;
    const result = [];

    for (let col = 0; col < numCols; col++) {
        const newRow = [];
        for (let row = 0; row < numRows; row++) {
            newRow.push(matrix[row][col]);
        }
        result.push(newRow);
    }

    return result;
}

function addMatrices(matrixA, matrixB) {
    const numRows = matrixA.length;
    const numCols = matrixA[0].length;
    const result = [];

    for (let row = 0; row < numRows; row++) {
        const newRow = [];
        for (let col = 0; col < numCols; col++) {
            newRow.push(matrixA[row][col] + matrixB[row][col]);
        }
        result.push(newRow);
    }

    return result;
}

function multiplyMatrices(matrixA, matrixB) {
    const rowsA = matrixA.length;
    const colsA = matrixA[0].length;
    const colsB = matrixB[0].length;
    const result = [];

    for (let row = 0; row < rowsA; row++) {
        const newRow = [];
        for (let col = 0; col < colsB; col++) {
            let total = 0;
            for (let term = 0; term < colsA; term++) {
                total += matrixA[row][term] * matrixB[term][col];
            }
            newRow.push(total);
        }
        result.push(newRow);
    }

    return result;
}

function main() {
    console.log('=== Part A: Transpose a Matrix ===');
    let numRows = readlineSync.questionInt('Enter number of rows: ');
    let numCols = readlineSync.questionInt('Enter number of columns: ');
    let matrix = readMatrix(numRows);
    console.log('Original Matrix:');
    printMatrix(matrix);
    console.log('Transposed Matrix:');
    printMatrix(transposeMatrix(matrix));

    console.log();
    console.log('=== Part B: Add Two Matrices ===');
    numRows = readlineSync.questionInt('Enter number of rows: ');
    numCols = readlineSync.questionInt('Enter number of columns: ');
    console.log('Matrix A:');
    const a1 = readMatrix(numRows);
    console.log('Matrix B:');
    const b1 = readMatrix(numRows);
    console.log('Sum:');
    printMatrix(addMatrices(a1, b1));

    console.log();
    console.log('=== Part C: Multiply Two Matrices ===');
    const rowsA = readlineSync.questionInt('Enter rows of Matrix A: ');
    const colsA = readlineSync.questionInt('Enter columns of Matrix A (= rows of Matrix B): ');
    const colsB = readlineSync.questionInt('Enter columns of Matrix B: ');
    console.log('Matrix A:');
    const a2 = readMatrix(rowsA);
    console.log('Matrix B:');
    const b2 = readMatrix(colsA);
    console.log('Product:');
    printMatrix(multiplyMatrices(a2, b2));
}

main();
