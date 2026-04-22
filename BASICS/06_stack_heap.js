// Stack and Heap Memory in JavaScript
// Stack Memory: The stack is a region of memory that stores primitive values (like numbers, strings, booleans) and references to objects. It operates in a last-in-first-out (LIFO) manner. When a function is called, a new stack frame is created for that function, and when the function returns, its stack frame is removed.
// Heap Memory: The heap is a region of memory that stores objects and functions. It is used for dynamic memory allocation. When an object is created, it is stored in the heap, and a reference to that object is stored in the stack. The heap does not have a specific order like the stack, and it can grow and shrink as needed.

// Example to illustrate stack and heap memory
function createPerson(name, age) {
    return {
        name: name,
        age: age
    };
}

const person1 = createPerson("Alice", 30); // person1 is stored in the stack, but the object it references is stored in the heap , the createPerson function creates an object with properties name and age, which is stored in the heap, and person1 holds a reference to that object in the stack
const person2 = createPerson("Bob", 25); // person2 is stored in the stack, but the object it references is stored in the heap

console.log(person1); // Output: { name: "Alice", age: 30 }
console.log(person2); // Output: { name: "Bob", age: 25 }

// In this example, person1 and person2 are stored in the stack as references to objects that are stored in the heap. The actual objects with properties name and age are stored in the heap, and person1 and person2 hold references to those objects. When we access person1.name, JavaScript looks up the reference in the stack to find the object in the heap and retrieves the name property. This illustrates how stack and heap memory work together in JavaScript to manage data.
//stack(primitives) and heap(objects) are two different memory areas in JavaScript. The stack is used for storing primitive values and references to objects, while the heap is used for storing objects and functions. Understanding how these memory areas work can help you write more efficient code and avoid common pitfalls related to memory management.