console.log(2 > 1); // Output: true (2 is greater than 1)
console.log(2 < 1); // Output: false (2 is not less than 1)
console.log(2 >= 2); // Output: true (2 is greater than or equal to 2)
console.log(2 <= 3); // Output: true (2 is less than or equal to 3)
console.log(2 == "2"); // Output: true (loose equality, the string "2" is converted to the number 2 before comparison)
console.log(2 === "2"); // Output: false (strict equality, no type conversion, different types)
console.log(0 == false); // Output: true (loose equality, false is converted to 0 before comparison)
console.log(0 === false); // Output: false (strict equality, different types)
console.log(null == undefined); // Output: true (loose equality, null and undefined are considered equal)
console.log(null === undefined); // Output: false (strict equality, different types)
console.log(NaN == NaN); // Output: false (NaN is not equal to anything, including itself)
console.log(NaN === NaN); // Output: false (NaN is not equal to anything, including itself)
console.log(2 != "3"); // Output: true (loose inequality, the string "3" is converted to the number 3 before comparison)
console.log(2 !== "3"); // Output: true (strict inequality, different types)
console.log(2 != "2"); // Output: false (loose inequality, the string "2" is converted to the number 2 before comparison)
console.log(2 !== "2"); // Output: true (strict inequality, different types)
console.log(null > 0); // Output: false (null is converted to 0, so the comparison is 0 > 0, which is false)
console.log(null >= 0); // Output: true (null is converted to 0, so the comparison is 0 >= 0, which is true)
console.log(null == 0); // Output: false (loose equality, null is only equal to undefined, not to 0)
console.log(null === 0); // Output: false (strict equality, different types)
console.log(undefined == 0); // Output: false (loose equality, undefined is only equal to null, not to 0)
console.log(undefined === 0); // Output: false (strict equality, different types)
console.log(undefined > 0); // Output: false (undefined is converted to NaN, and any comparison with NaN returns false)
console.log(undefined >= 0); // Output: false (undefined is converted to NaN, and any comparison with NaN returns false)
console.log("apple" > "banana"); // Output: false (string comparison is based on Unicode values, "a" is less than "b")
console.log("apple" < "banana"); // Output: true (string comparison is based on Unicode values, "a" is less than "b")
console.log("apple" >= "apple"); // Output: true (string comparison, both strings are equal)
console.log("apple" <= "apple"); // Output: true (string comparison, both strings are equal)    
const id = Symbol("id");
const anotherId = Symbol("id");
console.log(id == anotherId); // Output: false (each Symbol is unique, even if they have the same description)
console.log(id === anotherId); // Output: false (each Symbol is unique, even if they have the same description) 
const bigNumber1 = 9007199254740991n; // This is the maximum safe integer in JavaScript, represented as a BigInt
const bigNumber2 = 9007199254740991n; // Another BigInt with the same value
console.log(bigNumber1 == bigNumber2); // Output: true (BigInts with the same value are considered equal)
console.log(bigNumber1 === bigNumber2); // Output: true (BigInts with the same value are considered strictly equal)
const obj1 = { name: "Alice" }; // Two different objects with the same content  
const obj2 = { name: "Alice" };
console.log(obj1 == obj2); // Output: false (objects are compared by reference, not by content)
console.log(obj1 === obj2); // Output: false (objects are compared by reference, not by content)
const obj3 = obj1; // obj3 references the same object as obj1
console.log(obj1 == obj3); // Output: true (obj1 and obj3 reference the same object)
console.log(obj1 === obj3); // Output: true (obj1 and obj3 reference the same object)
const function1 = function() { return "Hello"; }; // Two different functions with the same content
const function2 = function() { return "Hello"; };
console.log(function1 == function2); // Output: false (functions are compared by reference, not by content)
console.log(function1 === function2); // Output: false (functions are compared by reference, not by content)
const function3 = function1; // function3 references the same function as function1
console.log(function1 == function3); // Output: true (function1 and function3 reference the same function)
console.log(function1 === function3); // Output: true (function1 and function3 reference the same function)
let a = 5;
a++; // Incrementing a by 1, now a is 6
console.log(a); // Output: 6
a--; // Decrementing a by 1, now a is back to 5
console.log(a); // Output: 5    
