"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function processInput(input) {
    if (typeof input === 'boolean') {
        if (input) {
            console.log(`Giá trị là true - tiến hành xử lý`);
        }
        else {
            console.log(`Giá trị là false - dừng xử lý`);
        }
    }
    else if (typeof input === 'number') {
        if (input < 2) {
            console.log(`Số ${input} không phải là số nguyên tố`);
            return;
        }
        let isPrime = true;
        for (let i = 2; i <= Math.sqrt(input); i++) {
            if (input % i === 0) {
                isPrime = false;
                break;
            }
        }
        if (isPrime) {
            console.log(`Số ${input} là số nguyên tố`);
        }
        else {
            console.log(`Số ${input} không phải là số nguyên tố`);
        }
    }
    else if (typeof input === 'string') {
        let isNumber = /^\d+$/.test(input);
        if (isNumber) {
            let num = Number(input);
            let squared = num * num;
            console.log(`${squared}`);
        }
        else {
            let letterCount = (input.match(/[a-zA-Z]/g) || []).length;
            console.log(`${letterCount} ký tự chữ cái`);
        }
    }
}
