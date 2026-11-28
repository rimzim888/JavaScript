const myObject = {
    js: 'javascript',
    cpp: 'C++',
    rb: "ruby",
    swift: "swift by apple"
}

for (const key in myObject) {
//    console.log(`${key} shortcut is for ${myObject[key]}`);
}

// key gives us the key.
// myObject[key] gives us the value associated with that key.


const programming = ["js", "rb", "py", "java", "cpp"]

for (const key in programming) {
  //  console.log(key); in array keys are nums starting from 0 whilst in object that can be string and other things
    
  //  console.log(programming[key]);
}

// const map = new Map()
// map.set('IN', "India")
// map.set('USA', "United States of America")
// map.set('Fr', "France")
// map.set('IN', "India")

// for (const key in map) {
//     console.log(key);
// }

//for...in goes through the property keys. For an array, those keys are its indexes.for...of directly gives you each element of the array.

//Unlike an array, a Map stores key-value pairs.for...in doesn't work here because Map entries aren't ordinary enumerable object properties.A Map stores its entries internally using its own Map data structure. Its entries are not ordinary enumerable object properties.

// for...in → Think KEYS.
// for...of → Think VALUES / ITERABLE ELEMENTS.