const myNumers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// const newNums = myNumers.map( (num) => { return num + 10})

const newNums = myNumers
                .map((num) => num * 10 )
                .map( (num) => num + 1)
                .filter( (num) => num >= 40)

console.log(newNums);

// map() takes every element, performs an operation on it, and returns a new array containing the modified elements.

// This is called method chaining. The output of one method becomes the input of the next method.

// An object stores data in key-value pairs.
// A Map is a JavaScript data structure that also stores data in key-value pairs.
//map() is an array method, not a data structure.