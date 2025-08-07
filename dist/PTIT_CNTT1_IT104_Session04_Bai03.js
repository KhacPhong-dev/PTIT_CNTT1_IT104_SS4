"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let students = [
    { name: "Alice", age: 20, email: "alice@example.com" },
    { name: "Bob", age: 22, email: "bob@example.com" },
    { name: "Charlie", age: 21, email: "charlie@example.com" }
];
students.forEach(student => {
    console.log(`Tên tôi là ${student.name}, tôi ${student.age} tuổi và email của tôi là ${student.email}`);
});
