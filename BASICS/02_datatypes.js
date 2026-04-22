"use strict"; // Enabling strict mode for better error handling and to prevent certain actions , treat all JS code as new and modern
//alert("Welcome to JavaScript Data Types!"); // Displaying an alert message to the user , we are using node.js so this will not work, but in a browser environment, it would show a pop-up alert
// Data Types in JavaScript
// 1. Primitive Data Types
let name = "John Doe"; // String
let age = 30; // Number
let isActive = true; // Boolean
let undefinedValue; // Undefined
let nullValue = null; // Null
let symbolValue = Symbol("unique"); // Symbol

// 2. Non-Primitive Data Types (Objects)
let person = {
    name: "John Doe",
    age: 30,
    isActive: true
}; // Object

let numbers = [1, 2, 3, 4, 5]; // Array (which is a type of object)

function greet() {
    console.log("Hello!");
} // Function (which is also a type of object)

console.log("Name:", name);
console.log("Age:", age);
console.log("Is Active:", isActive);
console.log("Undefined Value:", undefinedValue);
console.log("Null Value:", nullValue);
console.log("Symbol Value:", symbolValue);
console.log("Person Object:", person);
console.log("Numbers Array:", numbers);
console.log(typeof (nullValue)); // Output: object (this is a known quirk in JavaScript, null is considered an object)
console.log(typeof (undefinedValue));
greet(); // Calling the greet function  