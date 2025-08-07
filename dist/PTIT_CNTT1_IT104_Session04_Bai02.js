"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let avg = arr.reduce((sum, value) => sum + value, 0) / arr.length;
console.log("Average:", avg);
