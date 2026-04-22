const name = "Alice"; // String literal
const repository = 'JavaScript Basics'; // String literal using single quotes
const message = `Welcome to ${repository}, ${name}!`; // Template literal using backticks and interpolation

console.log(name); // Output: Alice
console.log(repository); // Output: JavaScript Basics
console.log(message); // Output: Welcome to JavaScript Basics, Alice!

// String properties and methods
console.log(name.length); // Output: 5 (length of the string)
console.log(name.toUpperCase()); // Output: ALICE (converts the string to uppercase)
console.log(name.toLowerCase()); // Output: alice (converts the string to lowercase)
console.log(name.charAt(0)); // Output: A (returns the character at index 0)
console.log(name.indexOf("i")); // Output: 1 (returns the index of the first occurrence of "i")
console.log(name.includes("lic")); // Output: true (checks if the string includes "lic")
console.log(name.split("")); // Output: ["A", "l", "i", "c", "e"] (splits the string into an array of characters)
console.log(name.replace("Alice", "Bob")); // Output: Bob (replaces "Alice" with "Bob")
console.log(name.substring(1, 4)); // Output: lic (returns the substring from index 1 to 4)
console.log(name.trim()); // Output: Alice (removes whitespace from both ends of the string)
console.log(name.repeat(3)); // Output: AliceAliceAlice (repeats the string 3 times)    
const str = new String("Hello"); // Creating a string object using the String constructor
console.log(str); // Output: [String: 'Hello'] (this is a String object, not a primitive string)
console.log(typeof str); // Output: object (the type of str is object because it's a String object)
console.log(str.valueOf()); // Output: Hello (returns the primitive string value of the String object)
console.log(str.__proto__); // Output: String.prototype (the prototype of the String object)
console.log(str.substring(1, 4)); // Output: ell (using the substring method on the String object)
console.log(str.slice(1, 4)); // Output: ell (using the slice method on the String object)
console.log(str.slice(-3)); // Output: llo (using negative index with slice to get the last 3 characters)
const newstr = "  hello   ";
console.log(newstr.trim()); // Output: "hello" (removes whitespace from both ends of the string)
console.log(newstr.trimStart()); // Output: "hello   " (removes whitespace from the start of the string)
console.log(newstr.trimEnd()); // Output: "  hello" (removes whitespace from the end of the string)
const url = "https://www.example.com/path/to/resource?query=string#fragment";
console.log(url.replace("https://", 'http://')); // Output: http://www.example.com/path/to/resource?query=string#fragment (replaces "https://" with "http://")
console.log(url.includes("example")); // Output: true (checks if the URL includes "example")
console.log(url.split("/")); // Output: ["https:", "", "www.example.com", "path", "to", "resource?query=string#fragment"] (splits the URL into an array using "/" as the separator)