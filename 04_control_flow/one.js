// if

const isUserloggedIn = true
const temperature = 41

if ( temperature === 40 ){
//    console.log("less than 50");
} else {
 //   console.log("temperature is greater than 50");
}

// console.log("Execute");

// <, >, <=, >=, ==(check if equal), !=(not equals to), === (checks data type also), !==(whether the value OR data type is different)
// === and !== are called strict comparison operators


const score = 200

if (score > 100) {
    let power = "fly"
  //  console.log(`User power: ${power}`);
}

// console.log(`User power: ${power}`); // power is in scope {} that is why error if it is var it will excute




// const balance = 1000

// if (balance > 500) console.log("test"), console.log("test2");

// if (balance < 500) {
//     console.log("less than 500");
// } else if (balance < 750) {
//     console.log("less than 750");
    
// } else if (balance < 900) {
//     console.log("less than 750");
    
// } else {
//     console.log("less than 1200");

// }
 



const userLoggedIn = true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if (userLoggedIn && debitCard && 2==3) {
    console.log("Allow to buy course");
}

if (loggedInFromGoogle || loggedInFromEmail) {
    console.log("User logged in");
}