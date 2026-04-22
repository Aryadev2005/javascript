let score = 33

// Implicit Type Conversion (Type Coercion)
let result1 = score + " points"; // The number 33 is implicitly converted to a string and concatenated with " points"
console.log(result1); // Output: "33 points"

// Explicit Type Conversion
let result2 = String(score) + " points"; // The number 33 is explicitly converted to a string using the String() function
console.log(result2); // Output: "33 points"

// Another example of explicit type conversion
let result3 = Number("42") + score; // The string "42" is explicitly converted to a number using the Number() function, then added to score
console.log(result3); // Output: 75

// Using parseInt for explicit type conversion
let result4 = parseInt("100") + score; // The string "100" is parsed as an integer and added to score
console.log(result4); // Output: 133

// Using parseFloat for explicit type conversion
let result5 = parseFloat("3.14") + score; // The string "3.14" is parsed as a floating-point number and added to score
console.log(result5); // Output: 36.14
// converting "33abc" to a number will result in 33, as parseInt will stop parsing when it encounters a non-numeric character
let result6 = parseInt("33abc") + score; // The string "33abc" is parsed as an integer, resulting in 33, which is then added to score
console.log(result6); // Output: 66
let a = "33abc";
let b = Number(a); // The string "33abc" cannot be fully converted to a number, so it results in NaN (Not-a-Number)
console.log(b); // Output: NaN          
console.log(typeof a); // Output: string
console.log(typeof b); // Output: number (NaN is of type number in JavaScript)
let logicalResult = Boolean(score); // The number 33 is truthy, so it will be converted to true
console.log(logicalResult); // Output: true
let zeroResult = Boolean(0); // The number 0 is falsy, so it will be converted to false
console.log(zeroResult); // Output: false
// difference between parseInt and Number when converting a string with non-numeric characters
let parseIntResult = parseInt("33abc"); // parseInt will parse the leading numeric part and ignore the rest, resulting in 33
console.log(parseIntResult); // Output: 33
let numberResult = Number("33abc"); // Number will attempt to convert the entire string and fail, resulting in NaN
console.log(numberResult); // Output: NaN