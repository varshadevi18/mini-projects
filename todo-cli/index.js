const fs = require("fs");

const command = process.argv[2];
const task = process.argv[3];

// reading the tasks
let tasks = JSON.parse(fs.readFileSync("todo.json", "utf8"));

if (command === "add") {
    tasks.push(task);
    fs.writeFileSync("todo.json", JSON.stringify(tasks, null, 2));
    console.log("Task added:", task);
}

else if (command === "delete") {
    tasks = tasks.filter((t) => t !== task);
    fs.writeFileSync("todo.json", JSON.stringify(tasks, null, 2));
    console.log("Task deleted:", task);
}

else if (command === "list") {
    console.log("Your Tasks:");
    tasks.forEach((t, i) => console.log(i + 1, t));
}

else {
    console.log("Commands: add, delete, list");
}
