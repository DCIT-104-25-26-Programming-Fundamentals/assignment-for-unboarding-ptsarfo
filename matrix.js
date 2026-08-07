// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 4
// =============================================================================
//
// TASK: Matrix Operations
//
// Write a JavaScript program that performs three operations on matrices
// (2D arrays), each implemented in its own function.
//
// In JavaScript, a matrix is represented as an array of arrays:
//   let matrix = [[1, 2, 3], [4, 5, 6]];   // 2 rows, 3 columns
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_04_matrix_operations.js
//
// -----------------------------------------------------------------------------
// PART A — Transpose a Matrix
// -----------------------------------------------------------------------------
// - Read an M x N matrix from the user.
// - Compute and display its transpose (rows become columns, columns become rows).
//
// Example (2 x 3 input):
//
//   Original Matrix:      Transposed Matrix:
//   1  2  3               1  4
//   4  5  6               2  5
//                         3  6
//
// -----------------------------------------------------------------------------
// PART B — Add Two Matrices
// -----------------------------------------------------------------------------
// - Read two matrices of exactly the same size (M x N).
// - Compute their element-wise sum and display the result.
//
// -----------------------------------------------------------------------------
// PART C — Multiply Two Matrices
// -----------------------------------------------------------------------------
// - Read matrix A of size M x N and matrix B of size N x P.
//   (Number of COLUMNS in A must equal number of ROWS in B.)
// - Compute and display the matrix product A x B (result is M x P).
//
// -----------------------------------------------------------------------------
// EXPECTED INPUT FORMAT
// -----------------------------------------------------------------------------
// When entering a row, the user types all values on one line separated by spaces:
//
//   Enter number of rows: 2
//   Enter number of columns: 3
//   Enter row 1: 1 2 3
//   Enter row 2: 4 5 6
//
// Hint: Use row.split(' ').map(Number) to convert a line of text into an array
// of numbers.
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Use nested loops for all operations (no external libraries).
// - Each operation must be in its own function (see scaffold below).
// - Display each matrix in a neat, aligned grid format.
// - Tip: Complete Part A first, then Parts B and C.
//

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
