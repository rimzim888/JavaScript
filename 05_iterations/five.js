const coding = ["js", "ruby", "java", "python", "cpp"]

// coding.forEach( function (val){ // (call back function) // doesnt have a name
//     console.log(val);
// } )

// coding.forEach( (item) => {
//     console.log(item);
// } )

// function printMe(item){
//     console.log(item);
// }

//  coding.forEach(printMe)

coding.forEach( (item, index, arr)=> {
    console.log(item, index, arr);
} ) // item in forEach() is simply a parameter that represents the current element of the array.

/*
forEach() is an array method.
It executes a callback function for every array element.
item is not a JavaScript keyword. It's just a variable name.
You can name it item, value, element, etc.
Does not return a new array
 */



const myCoding = [
    {
        languageName: "javascript",
        languageFileName: "js"
    },
    {
        languageName: "java",
        languageFileName: "java"
    },
    {
        languageName: "python",
        languageFileName: "py"
    },
]

myCoding.forEach( (item) => {
    
    console.log(item.languageName);
} )