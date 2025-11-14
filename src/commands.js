import { print, clearOutput } from "./core.js";
import { storage } from "./storage.js";

let notes = storage.load("notes");
let todos = storage.load("todos");

const commandList = [
    "help",
    "time",
    "clear",
    "add note <text>",
    "notes",
    "delete notes",
    "todo add <task>",
    "todo list",
    "todo clear"
];

export function handleCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;

    // show what user typed
    // (echo already printed in app.js, so no need here)

    // special pattern-based commands first
    if (cmd.startsWith("add note ")) {
        const text = cmd.substring("add note ".length).trim();
        if (!text) {
            print("Please provide some text after 'add note'.");
            return;
        }
        notes.push(text);
        storage.save("notes", notes);
        print("📝 Note added.");
        return;
    }

    if (cmd.startsWith("todo add ")) {
        const task = cmd.substring("todo add ".length).trim();
        if (!task) {
            print("Please provide a task after 'todo add'.");
            return;
        }
        todos.push({ text: task, done: false });
        storage.save("todos", todos);
        print("📌 Task added.");
        return;
    }

    // simple exact commands
    switch (cmd) {
        case "help":
            print("Available commands:");
            commandList.forEach(c => print("  " + c));
            return;

        case "time":
            print("Current time: " + new Date().toLocaleString());
            return;

        case "clear":
            clearOutput();
            return;

        case "notes":
            if (notes.length === 0) {
                print("No notes saved.");
            } else {
                notes.forEach((n, i) => print((i + 1) + ") " + n));
            }
            return;

        case "delete notes":
            notes = [];
            storage.save("notes", notes);
            print("All notes deleted.");
            return;

        case "todo list":
            if (todos.length === 0) {
                print("No tasks yet.");
            } else {
                todos.forEach((t, i) =>
                    print((i + 1) + ") " + t.text + (t.done ? " [Done]" : " [Pending]"))
                );
            }
            return;

        case "todo clear":
            todos = [];
            storage.save("todos", todos);
            print("All tasks cleared.");
            return;

        default:
            // unknown command → try suggestion
            unknownWithSuggestion(cmd);
            return;
    }
}

/** Suggest nearest command (very simple logic, no heavy maths) */
function unknownWithSuggestion(cmd) {
    print("Unknown command: '" + cmd + "'");

    const base = cmd.toLowerCase();
    let suggestion = null;

    // find exact startsWith / contains match from known basic commands
    const baseCommands = ["help", "time", "clear", "notes", "todo", "add", "delete"];
    for (const c of baseCommands) {
        if (c.startsWith(base) || base.startsWith(c) || c.includes(base) || base.includes(c)) {
            suggestion = c;
            break;
        }
    }

    if (!suggestion) {
        // if nothing found, just tell user to use help
        print("Type 'help' to see list of commands.");
    } else {
        print("Did you mean something like: '" + suggestion + "' ? (Type 'help' for full list.)");
    }
}
