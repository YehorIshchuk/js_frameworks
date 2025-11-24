"use strict";
function printMessage(message, count = 1) {
    for (let i = 0; i < count; i++) {
        console.log(message);
    }
}
printMessage("Hello from TS", 3);
printMessage("Default count example");
