/*
JavaScript Execution Context

The environment in which JavaScript code is executed.

Whenever JavaScript runs your code, it needs an environment to:
- Manage variables.
- Execute functions.
- Keep track of the code being executed.
That environment is called Execution Context.

3 types of Execution Context
1. Global Execution Context (GEC)
- Created when JavaScript code starts running.
- It is the default execution environment.
- In a browser, the global object is window.
- In Node.js, the global object is global.
- this var keeps or allocates global ec

2. Function Execution Context (FEC)
- Created whenever a function is called.
- Every function call gets its own execution context.

3. Eval Execution Context
- Created when code is executed using eval().
- Not commonly used in everyday JavaScript.

JavaScript Execution Context has two main phases:
1. Memory Creation Phase (also called Creation Phase)

Memory is prepared for variables and functions.
val1 → Uninitialized
val2 → Uninitialized
addNum → Function definition
result → Uninitialized

var gets undefined.
let and const remain uninitialized.
Function declarations get their complete definition.

2. Execution Phase

val1 → 10
val2 → 5
addNum(10, 5) → 15 new variable environment + execution thread again 

memory phase[ val 1 and val 2 - uninitialised and total is undefined] and execution context [ num 1 - 10 and num 2 = 5 total - 15; total returns back to gec]

this new variable environment + execution thread deletes also after its work

result → 15

Code executes line by line.
Values are assigned to variables.
Functions are called and executed.
Return values are sent back to the caller.

ex - let val1 = 10;
let val2 = 5;

function addNum(num1, num2) {
    let total = num1 + num2;
    return total;
}

let result = addNum(val1, val2);
*/


/*
call stack

A Call Stack is a mechanism JavaScript uses to keep track of function calls.

It follows LIFO (Last In, First Out).


ex - 
function one() {
    console.log("One");
    two();
}

function two() {
    console.log("Two");
    three();
}

function three() {
    console.log("Three");
}

one();

o/p
 One
Two
Three

one() is called → "One" gets printed.
Inside one(), two() is called → "Two" gets printed.
Inside two(), three() is called → "Three" gets printed.
three() finishes first.
Then two() finishes.
Finally, one() finishes.
*/