const marvel_heros = ["Iron Man", "Captain America", "Thor", "Hulk", "Black Widow"];
const dc_heros = ["Superman", "Batman", "Wonder Woman", "Flash", "Green Lantern"];

// marvel_heros.push(dc_heros); // Adding the entire dc_heros array as a single element to the end of the marvel_heros array using the push method
marvel_heros = marvel_heros.concat(dc_heros); // Concatenating the dc_heros array to the end of the marvel_heros array using the concat method, this creates a new array but does not modify the original marvel_heros array
console.log(marvel_heros); // Output: ["Iron Man", "Captain America", "Thor", "Hulk", "Black Widow", "Superman", "Batman", "Wonder Woman", "Flash", "Green Lantern"]
const all_heros = [...marvel_heros, ...dc_heros]; // Creating a new array by spreading the elements of both marvel_heros and dc_heros arrays using the spread operator, this creates a new array that includes all the elements from both arrays
console.log(all_heros); // Output: ["Iron Man", "Captain America", "Thor", "Hulk", "Black Widow", "Superman", "Batman", "Wonder Woman", "Flash", "Green Lantern"]
const another_array = [ 1,2,3,[4,5],7,8,[4,[7,8]] ]; // This is an array that contains both primitive values and nested arrays
console.log(another_array); // Output: [1, 2, 3, [4, 5], 7, 8, [4, [7, 8]]] (logging the array to the console)
console.log(another_array[3]); // Output: [4, 5] (accessing the nested array at index 3)
console.log(another_array[6][1][0]); // Output: 7 (accessing the nested array at index 6, then accessing the nested array at index 1, and finally accessing the element at index 0 of that nested array)
const real_another_array = another_array.flat(Infinity); // Flattening the nested array using the flat method with Infinity as the depth
console.log(real_another_array); // Output: [1, 2, 3, 4, 5, 7, 8, 4, 7, 8] (the nested arrays are flattened into a single array)

console.log(Array.isArray("Hitesh")); // Output: false (checking if the string "Hitesh" is an array, which it is not)
console.log(Array.from("Hitesh")); // Output: ["H", "i", "t", "e", "s", "h"] (creating an array from the string "Hitesh", where each character becomes an element in the array)
console.log(Array.from({name: "Hitesh"})); // Output: [] (creating an array from an object that does not have iterable properties, resulting in an empty array)


let score1 = 100;
let score2 = 200;
let score3 = 300;
const scores = [score1, score2, score3]; // Creating an array that contains the values of score1, score2, and score3
console.log(scores); // Output: [100, 200, 300] (logging the scores array to the console)
score1 = 400; // Modifying the value of score1 after it has been added to the scores array
console.log(scores); // Output: [100, 200, 300] (the scores array still contains the original values of score1, score2, and score3, because it holds the values at the time they were added to the array, not references to the variables)