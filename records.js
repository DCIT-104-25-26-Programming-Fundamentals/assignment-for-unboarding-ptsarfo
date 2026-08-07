const readlineSync = require('readline-sync');

function computeAverage(scores) {
    let total = 0;
    for (let pos = 0; pos < scores.length; pos++) {
        total += scores[pos];
    }
    return total / scores.length;
}

function addStudent(students) {
    const name = readlineSync.question('Student name: ');
    const id = readlineSync.questionInt('Student ID: ');
    const count = readlineSync.questionInt('How many scores? ');

    const scores = [];
    for (let pos = 0; pos < count; pos++) {
        scores.push(readlineSync.questionInt(`Enter score ${pos + 1}: `));
    }

    students.push({ name, id, scores });
    console.log(`Student "${name}" added successfully.`);
}

function displayStudents(students) {
    if (students.length === 0) {
        console.log('No students have been added yet.');
        return;
    }

    console.log('-'.repeat(50));
    console.log(`${'Name'.padEnd(15)}${'ID'.padEnd(12)}${'Scores'.padEnd(15)}Average`);
    console.log('-'.repeat(50));
    for (const student of students) {
        const scoresStr = student.scores.join(', ');
        const average = computeAverage(student.scores);
        console.log(
            `${student.name.padEnd(15)}${String(student.id).padEnd(12)}${scoresStr.padEnd(15)}${average.toFixed(2)}`
        );
    }
    console.log('-'.repeat(50));
}

function calculateAverage(students) {
    const targetId = readlineSync.questionInt('Enter student ID: ');

    for (const student of students) {
        if (student.id === targetId) {
            const average = computeAverage(student.scores);
            console.log(`${student.name}'s average score: ${average.toFixed(2)}`);
            return;
        }
    }

    console.log('Error: Student ID not found.');
}

function displayMenu() {
    console.log('================================');
    console.log('   STUDENT RECORD SYSTEM MENU');
    console.log('================================');
    console.log('1. Add student');
    console.log('2. Display all students');
    console.log('3. Calculate average score');
    console.log('4. Quit');
}

function main() {
    const students = [];

    while (true) {
        displayMenu();
        const choice = readlineSync.question('Enter your choice (1-4): ');

        if (choice === '1') {
            addStudent(students);
        } else if (choice === '2') {
            displayStudents(students);
        } else if (choice === '3') {
            calculateAverage(students);
        } else if (choice === '4') {
            console.log('Goodbye!');
            break;
        } else {
            console.log('Error: Invalid choice. Please enter a number from 1 to 4.');
        }

        console.log();
    }
}

main();
