"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function processInput(choose) {
    if (typeof choose === "string") {
        console.log(choose.length + " ký tự");
    }
    else {
        if (choose % 2 === 0) {
            console.log("Số chẵn");
        }
        else {
            console.log("Số lẻ");
        }
    }
}
processInput("Hello");
processInput(42);
processInput(7);
