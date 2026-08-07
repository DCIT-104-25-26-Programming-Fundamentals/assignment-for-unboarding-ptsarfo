const readlineSync = require('readline-sync');

function displayMenu() {
    console.log('============================');
    console.log('     TO-DO LIST MENU');
    console.log('============================');
    console.log('1. Add task');
    console.log('2. View tasks');
    console.log('3. Delete task');
    console.log('4. Quit');
}

function addTask(tasks) {
    const task = readlineSync.question('Enter task: ');
    tasks.push(task);
    console.log(`Task added: "${task}"`);
}

function viewTasks(tasks) {
    if (tasks.length === 0) {
        console.log('Your list is empty. Add a task to get started!');
        return;
    }

    console.log('Your Tasks:');
    for (let i = 0; i < tasks.length; i++) {
        console.log(`${i + 1}. ${tasks[i]}`);
    }
}

function deleteTask(tasks) {
    viewTasks(tasks);
    if (tasks.length === 0) {
        return;
    }

    const choice = readlineSync.questionInt('Enter task number to delete: ');
    if (choice < 1 || choice > tasks.length) {
        console.log('Error: Invalid task number.');
        return;
    }

    const removed = tasks[choice - 1];
    tasks.splice(choice - 1, 1);
    console.log(`Task "${removed}" has been removed.`);
}

function main() {
    const tasks = [];

    while (true) {
        displayMenu();
        const choice = readlineSync.question('Enter your choice (1-4): ');

        if (choice === '1') {
            addTask(tasks);
        } else if (choice === '2') {
            viewTasks(tasks);
        } else if (choice === '3') {
            deleteTask(tasks);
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
