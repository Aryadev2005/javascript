const myArr = [1, 2, 3, 4, 5]; // This is an array literal that creates an array with the elements 1, 2, 3, 4, and 5
console.log(myArr); // Output: [1, 2, 3, 4, 5] (logging the array to the console)
console.log(myArr.length); // Output: 5 (the length property of the array returns the number of elements in the array)
console.log(myArr[0]); // Output: 1 (accessing the first element of the array using index 0)
console.log(myArr[2]); // Output: 3 (accessing the third element of the array using index 2)
myArr.push(6); // Adding a new element (6) to the end of the array using the push method
console.log(myArr); // Output: [1, 2, 3, 4, 5, 6] (the array now includes the new element)
myArr.pop(); // Removing the last element from the array using the pop method
console.log(myArr); // Output: [1, 2, 3, 4, 5] (the array is back to its original state after popping the last element)
myArr.unshift(0); // Adding a new element (0) to the beginning of the array using the unshift method
console.log(myArr); // Output: [0, 1, 2, 3, 4, 5] (the array now includes the new element at the beginning)
myArr.shift(); // Removing the first element from the array using the shift method
console.log(myArr); // Output: [1, 2, 3, 4, 5] (the array is back to its original state after shifting the first element)
myArr.splice(2, 1); // Removing 1 element at index 2 (the number 3) using the splice method
console.log(myArr); // Output: [1, 2, 4, 5] (the array now has the element at index 2 removed)
myArr.splice(2, 0, 3); // Adding the number 3 back at index 2 using the splice method
console.log(myArr); // Output: [1, 2, 3, 4, 5] (the array is back to its original state after splicing the element back in)
myArr.reverse(); // Reversing the order of the elements in the array using the reverse method
console.log(myArr); // Output: [5, 4, 3, 2, 1] (the array is now reversed)
myArr.sort(); // Sorting the elements of the array in ascending order using the sort method
console.log(myArr); // Output: [1, 2, 3, 4, 5] (the array is back to its original sorted state)
myArr.sort((a, b) => b - a); // Sorting the elements of the array in descending order using the sort method with a custom comparator function
console.log(myArr); // Output: [5, 4, 3, 2, 1] (the array is now sorted in descending order)
myArr.forEach((element) => {
    console.log(element); // Output: 5, 4, 3, 2, 1 (logging each element of the array to the console using the forEach method)
}); 
const myArr2 = myArr.map((element) => element * 2); // Creating a new array by multiplying each element of myArr by 2 using the map method
console.log(myArr2); // Output: [10, 8, 6, 4, 2] (the new array with each element multiplied by 2)  
const myArr3 = new Array(1,2,3,4,5); // This is another way to create an array using the Array constructor, it creates an array with the elements 1, 2, 3, 4, and 5
console.log(myArr3); // Output: [1, 2, 3, 4, 5] (logging the new array to the console)
const newArr = myArr.join(); // Joining the elements of myArr into a string using the join method, with a comma as the default separator
console.log(newArr); // Output: "5,4,3,2,1" (the elements of the array joined into a string)
const newArr2 = myArr.join("-"); // Joining the elements of myArr into a string using the join method, with a hyphen as the separator
console.log(newArr2); // Output: "5-4-3-2-1" (the elements of the array joined into a string with a hyphen as the separator)
const newArr3 = myArr.join(""); // Joining the elements of myArr into a string using the join method, with no separator
console.log(newArr3); // Output: "54321" (the elements of the array joined into a string with no separator)
console.log("A ", myArr); // Output: A  [5, 4, 3, 2, 1] (logging a string followed by the array to the console)
// Difference slice and splice
const arr = [1, 2, 3, 4, 5];
const slicedArr = arr.slice(1, 4); // The slice method returns a new array containing the elements from index 1 to index 3 (4 is not included)
console.log(slicedArr); // Output: [2, 3, 4] (the new array created by slicing the original array)
console.log(arr); // Output: [1, 2, 3, 4, 5] (the original array remains unchanged after slicing)
arr.splice(1, 3); // The splice method modifies the original array by removing elements starting from index 1 and removing 3 elements (2, 3, and 4)
console.log(arr); // Output: [1, 5] (the original array is modified after splicing)