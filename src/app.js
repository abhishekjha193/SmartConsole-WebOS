import { bootSystem, print } from "./core.js";
import { handleCommand } from "./commands.js";

const input = document.getElementById("input");

bootSystem(() => {
    print("Welcome to SmartConsole Web OS.");
    print("Type 'help' to see available commands.");
});

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        const cmd = input.value.trim();
        input.value = "";
        if (!cmd) return;
        // show user command
        print(cmd);
        // process it
        handleCommand(cmd);
    }
});
