/*
### What’s This Section About ? 

# This section is designed to help you revise JavaScript, starting with the basics. Although it covers fundamental concepts, it assumes you already have some knowledge of JavaScript and is not intended for complete beginners.

--------------------------------------------------------------------------------------------------

#0)Basic Info

JavaScript was developed by Brendan Eich in just 10 days in 1995 while he was working at Netscape Communications Corporation.
Initially named Mocha, it was later called LiveScript before adopting the name JavaScript. It's an interpreted language,
meaning it executes code line by line and is single-threaded.

JavaScript can be run in browsers and Node.js. Browsers use a JavaScript Engine for running JS code.

JavaScript Engine : A JavaScript engine is responsible for executing JavaScript code in the browser. 
It processes JavaScript, optimizes it, and runs scripts efficiently.

Rendering Engine: A Rendering engine (also called a layout engine) is responsible for converting 
HTML, CSS, and images into what you actually see on the screen. It determines how the webpage 
looks and is displayed.

Chrome use          : V8 engine      (Rendering - Blink),
Microsoft Edge uses : V8 engine      (Rendering - Blink),
Brave also use      : V8 engine      (Rendering - Blink),
Safari uses         : JavaScriptCore (Rendering - Webkit),
Firefox             : SpiderMonkey   (Rendering - Gecko), 

-Node.js, on the other hand, is not a framework or language but a software platform. It uses the V8 engine, the same one used by Google Chrome, to run JavaScript 
code in any terminal or command-line prompt.

JavaScript is fundamentally an interpreted language because it executes source code directly without 
a separate compilation step before runtime. However, modern JavaScript engines like V8 use JIT (just-in-time) compilation 
to optimize performance by compiling JavaScript code into machine code at runtime. So, while JavaScript remains an 
interpreted language, it benefits from JIT compilation in engines like V8, which significantly improves its performance. 

V8 uses just-in-time (JIT) compilation to translate JavaScript into optimized machine code at runtime, which speeds up
execution. So, while JavaScript benefits from improved performance with V8, it remains rooted in its interpreted nature.

-JavaScript is a synchronous single-threaded language, meaning it executes code line by line.

#1)Three way to declared variable in javascript (Var,let,Const)

>In var, we can redeclare and reassign them, and var is function-scoped.

var a = 10;
var a = 20;
console.log("In Var:", a);
a=30;
console.log("In Var:", a);

>In let, we cannot redeclared the variable but we can reassign them and let is block scoped.

let b = 30;
    b = 32;
console.log("In let:", b);
 
// let b = 40; // Invalid redeclaration in the same scope

>>>In const we cannot redeclared or reassign the variable and const is also a block scoped.

const c = 50;
console.log("In Const:", c);

>>Extra Info

🤚🔥V.Imp👉-When we use var and let, we can assign a variable's value After Declaration, but during
const, it is necessary to define the value during declaration

- var is function scope and let and const are block scoped

-Using let and const is generally better because they avoid problems caused by var's function scope 
and hoisting and let and const are block scope.


--Example:function scope using var

function one() {
    if(true){
        var a=10;
    }
        console.log(a) //output:10
    }
    one()
        
--Example:Block scoped using let
        
    function one() {
    if(true){
    let a=10;
    }
    console.log(a) // ReferenceError
}

one()

?? Identifiers: Names given to variables, functions, properties, etc, to uniquely identify them.


#2)Functions in Javascript, There are Three way :-

--1)Normal function

function naam() {
  console.log("Hi I am a normal Function");
}

naam();

function naamTwo(num1, num2) {
  console.log(num1 + num2);
}

naamTwo(5, 2);

function naamThree(add) {
  console.log(add);
}

naamThree(3 + 7);

--2)Anonymous Function (If a function doesn’t have a name,So we store it in a variable.)

  const ano = function () {
    console.log("Hello Ji I am a Anonymous Function");
 };

ano()

--3)Arrow Function

const arrow =(print,printTwo)=>{
    console.log(print,printTwo);
}

arrow ("I am an arrow Function", "✋Two");

>If there is a single Parameter in arrow function

const arrowTwo=(value)=>console.log(value);

arrowTwo("I am a Value");

--> Reference Assignment (The reference of one variable is given to another variable).

let a = [1, 2, 3, 5];

let b = a;

console.log(b);

>Function Expression (Store function into a variable called Function Expression)

  const fExpress = function ex() {
    console.log("I am a Function Expression");
  };

fExpress();

#3)Parameter and Argument

/*
Parameter and argument are both part of a function. When we call a function and pass a value inside it, we use an argument to send
that value. The parameter, on the other hand, receives the value sent by the argument and handles it within the function. So, when 
we call a function and try to pass a value, that value is called an argument. Then, inside the function, that value is received 
and handled by the parameter.

Example: 

let abc=(name)=>{
    return name;
}

console.log(abc("Yashu"))

-->Yashu ->Argument
-->name  ->Parameter

#4)About Call Back :-

A callback is a function passed to another function so it can be called as part of that operation.


---Extra Info For Knowledge Purpose

1. Types of Callbacks:
   - Synchronous callbacks run during the call to the function that receives them.
   - Asynchronous Callbacks: Executed after a delay or once a specific task (like an API request or 
   file read) is finished.

2. Common Use Cases:
   - API requests and database queries that are time-dependent.
   - Event handling, such as responding to button clicks.
   - Timers, using `setTimeout` or `setInterval`.

3. Drawbacks:
   - Using too many callbacks or nesting them deeply can result in callback hell, making your 
   code hard to read and maintain.
   - You can avoid callback hell by using promises or async/await, which provide a 
   cleaner way to handle asynchronous code.


#5)About Callback Hell :

Callback Hell is a situation in JavaScript where multiple nested callbacks are used to handle asynchronous operations, leading to deeply nested and difficult-to-read code. This makes the code hard to maintain, scale, and debug, this is called callback hell.


>Extra Info

1. Concept:
   - Callback Hell happens when callbacks are nested within each other, leading to deeply
    indented code.
   - This nesting can make the code look like a pyramid (often called the "Pyramid of Doom"), 
   making it harder to follow and manage.

2. Why It Happens:
   - Asynchronous operations (like reading files, making network requests, or waiting for timers) 
   often use callbacks to handle their results.
   - When multiple asynchronous operations are chained together, the need for callbacks in each 
   operation can lead to deep nesting.

--- Example:
 
let one = (callMe) => {
  setTimeout(() => {
    console.log("My");
    callMe();
  },1000);
};

let two = (callMe) => {
  setTimeout(() => {
    console.log("name");
    callMe();
  },1000);
};

let three = (callMe) => {
  setTimeout(() => {
    console.log("is");
    callMe();
  },1000);
};

let four = (callMe) => {
  setTimeout(() => {
    console.log("yash");
    callMe();
  },1000);
};

let five = (callMe) => {
  setTimeout(() => {
    console.log("mishra");
  },1000);
};


let start=()=>{
one((()=>{
  two((()=>{
    three(()=>{
      four(()=>{
        five()
      })
    })
  }))
}))
}

start()

-- In the example above, each function relies on the completion of the previous function, resulting in nested callbacks.

 Problems with Callback Hell:

   - Error Handling: Callback functions don't have built-in error handling like Promises or async/await. That's one of their biggest weaknesses.There’s no structured way like .catch() in Promises or try...catch in async/await to handle errors.

   - Readability: Deeply nested callbacks make it hard to read and understand the code.

--Solutions:

  - Promises: Flatten the code structure by chaining `.then()` calls.
  - Async/Await: Write asynchronous code in a more synchronous-looking style, improving readability and maintainability.

>Summary

In summary, callback hell is the challenge of managing deeply nested callbacks in asynchronous code.it can make the code hard to read and maintain. Modern solutions like Promises and async/await
provide cleaner, more manageable ways to handle asynchronous operations, reducing the problems
associated with callback hell.

#6)Promises

Promises are a better alternative to callbacks for handling code. If our code is successful, it resolves with the help of the resolve function. If our code fails, we can handle it with the help of the reject function and we can use catch for handling errors in promises.

--A promise can have three states:

.Pending: The work is still happening.
.Fulfilled: The promise completed successfully with a value.
.Rejected: The work failed, and there’s an error.

--We also have catch and finally  

.catch(()=>{

})

.finally(()=>{

})

- `.catch()` is used to handle rejected Promises or errors that occur during asynchronous operations.

- A promise's .finally() handler runs after that promise fulfills or rejects.

--Why are Promises Used?

- To avoid callback hell: Writing a lot of nested callbacks makes code hard to read, promises simplify that.
- Better error handling: Promises handle errors in a clear way using .catch().
- Easier chaining: You can run tasks one after another using .then().

>Syntax 

let promise = new Promise (function (resolve, reject) {

// Make an asynchronous call and either resolve or reject

});

>Example of Promises (API calling with Promises)

--Note 
Promises are used to handle asynchronous operations. You can use .then() to run code when the Promise resolves, providing a callback. Alternatively, async/await is a more readable syntax that still relies on Promises under the hood, making asynchronous code look synchronous.

fetch("https://jsonplaceholder.typicode.com/users/1")
  .then((info) => {
    if (!info.ok) {
      throw new Error("HTTP " + info.status);
    }
    return info.json();
  })
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log("error", error);
  })
  .finally(() => {
    console.log("Api fetching completed");
  });

  - .then() handles the fulfilled (successful) result of a Promise.
  - .catch() handles any errors or rejections that occur in the promise

#7)Async Await

An async function always returns a promise. A return value resolves that promise, and an uncaught error rejects it.

Inside an async function, await pauses that function until the awaited value is ready. Other JavaScript can keep running. If the awaited promise rejects, await throws the rejection reason, which you can handle with try/catch.

>Example of async/await (API calling with async await)

async function userInfo() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }

    const data = await response.json();
    console.log(data);
  } 
  catch (error) {
    console.log("Error", error);
  } 
  finally {
    console.log("Api fetching completed");
  }
}

userInfo();

#8)Scope Chain, Lexical Scope (Closure)

>Scope Chain

--Simple Explanation:

Scope Chain: When the JavaScript engine needs to find a variable, it starts looking in the current scope. 
If it doesn't find it, it moves to the outer scope, and keeps going up the chain until it reaches the global scope.

--Example:

function outerFunction() {
  var outerVar = "I am outside!";

  function innerFunction() {
    console.log(outerVar); // Looks in innerFunction's scope first, then outerFunction's scope
  }

  innerFunction();
}

outerFunction()

In this example:
- `innerFunction` looks for `outerVar`.
- It doesn't find `outerVar` in its own scope, so it looks in `outerFunction`'s scope.
- This process of looking up through the scopes is the scope chain.


> Lexical Scope

Definition: Lexical scope means that a inner function can access variables that are defined in its outer scope.

-- Simple Explanation:

Lexical Scope:If you have a function inside another function (nested function), 
the inner function can access variables from the outer function.

--Example:

function outerFunction() {
  var outerVar = "I am outside!";

  function innerFunction() {
    console.log(outerVar); // Can access outerVar because of lexical scope
  }

  innerFunction();
}

outerFunction();

In this example:
- `outerVar` is defined in `outerFunction`.
- `innerFunction` can access `outerVar` because it is within the lexical scope of `outerFunction`.

-- Summary In simple terms:

-The scope chain is the path JavaScript follows to find a variable if it's not in the current box. (Because)
-Lexical scope is like a nested set of boxes. The inner box (function) can look into the outer box (function) to find variables. 

#9)What is Closure

A closure in JavaScript means that an inner function has access to the outer function’s variable and even after 
the outer function has completed execution.

let outerFun=()=>{
  let name="My Name is Yash I am a Front End Developer";
  function innerFun (){
   console.log(name)
  }
  return innerFun;
}

let print=outerFun();
print()


#10) Static Languages vs Dynamic Languages

--Static Languages:

Static programming languages, such as Java, C++, Kotlin, etc. require the developer to explicitly declare the data type of
variables at the time of declaration. For example, in Java, you would write `int number = 10;`, where the type `int` must 
be mentioned. These languages use a compiler to convert the entire source code into machine code before execution. The 
compiler scans the whole codebase during this compilation phase, and this process happens before the program is run.

If there are any syntax errors, type mismatches, or other issues, they are reported during compilation—before the program 
even starts executing. This early error detection makes static languages highly suitable for large-scale applications, as
many problems can be caught early, reducing runtime failures and improving overall code safety and reliability.


--Dynamic Languages:

Dynamic programming languages, such as Python, JavaScript, PHP, etc. do not require developers to explicitly specify variable 
types during declaration. For instance, you can simply write `number = 10` in Python or JavaScript without mentioning the type. 
These languages use an interpreter, which reads and executes the code line by line during runtime, unlike static languages
where code is compiled beforehand.

In dynamic languages, code is interpreted at runtime, so errors are only detected when the interpreter reaches the specific
line causing the issue. This means the program may execute partially before throwing an error. While dynamic languages offer more
flexibility, quicker prototyping, and faster development cycles, they can also introduce unexpected bugs that are harder to trace,
especially in larger codebases.


#11) Hoisting Explained

Hoisting describes which bindings are available before JavaScript runs the statements in a scope. JavaScript prepares those bindings before execution. The source text stays in place.

- A var binding is initialized to undefined before the assignment runs.
- A let or const binding exists from the start of its scope and stays uninitialized until its declaration runs. Reading it during that period throws a ReferenceError. See #12) for the temporal dead zone.
- A function declaration is available before its line runs.

hoistedFunction();

function hoistedFunction() {
  console.log("This function is hoisted!");
}

A function expression is evaluated when execution reaches it. Before then, the result of trying to call it depends on the variable declaration. Run these snippets separately.

a(); // TypeError because a currently holds undefined
var a = function () {
  console.log("Hello");
};

b(); // ReferenceError because b is still in the temporal dead zone
const b = function () {
  console.log("Hello");
};

#12)Temporal Dead Zone (TDZ)

The Temporal Dead Zone (TDZ) refers to the period in which variables declared with let or const are hoisted but 
cannot be accessed until the code execution reaches their declaration. If we try to access them before declaration,
 it results in a ReferenceError. This is known as the Temporal Dead Zone.

--Simple Explanation

Temporal Dead Zone (TDZ) means you cannot access a variable declared with let or const before its declaration. If you try, 
it throws a ReferenceError. (Uncaught ReferenceError: Cannot access 'variableName' before initialization)

(On the other hand, variables declared with var are hoisted and automatically initialized to undefined, 
so you can access var before declaration, but it just return undefined instead of throwing a ReferenceError)

--Why Does This Happen?

-var is hoisted and initialized with undefined, so you can access it before declaration.
-let and const are also hoisted, but they are not initialized immediately, This means they exist in a "Temporal Dead Zone" from the start of the block until the
execution reaches the declaration.
-let, const, and class declarations have a TDZ. A var binding is initialized to undefined.

--Examples of var, let, and const. Run each declaration example separately.

console.log(myVar); // Output: undefined ( it hoisted but initialized with `undefined`)
var myVar = 10;

console.log(myLet); // Uncaught ReferenceError: Cannot access 'myLet' before initialization (it also hoisted but not initialized with `undefined and goes into TDZ))
let myLet = 20;

console.log(myConst); // Uncaught ReferenceError: Cannot access 'myConst' before initialization  (it also hoisted but not initialized with `undefined and goes into TDZ)
const myConst = 30;


#13) undefined, undeclared names, null, and NaN

undefined is a value. You can see it when reading a missing property, reading a variable declared without an initializer, or calling a function that returns no value.

let value;
console.log(value);         // undefined
console.log({}.missingKey); // undefined

An undeclared name has no binding in the current scope or its outer scopes. Reading it directly throws a ReferenceError.

console.log(missingName); // ReferenceError when no such name was declared

null is commonly used to show the intentional absence of a value.

const profile = { middleName: null };
console.log(profile.middleName); // null

NaN is a special numeric value. It can result from an invalid calculation or a failed conversion to a number.

const result = Number("hello");
console.log(result);               // NaN
console.log(Number.isNaN(result)); // true

#14) Global Execution Context and Execution Context (Detailed)

An execution context keeps track of what JavaScript is running and which bindings it can access. A classic script runs its top-level code in a global execution context. ES modules have their own top-level scope.

Before a classic script runs its statements, JavaScript prepares its declarations. Function declarations are ready to call, var bindings start as undefined, and let and const bindings remain uninitialized until their declarations run. See #11) and #12) for examples.

When a regular function is called, its execution context goes on top of the call stack. When the function returns, that context comes off the stack and its caller resumes. The most recent active call is on top. When a script finishes, its execution context leaves the stack. Global bindings can still be available to later code in the same environment.

#15) Event Loop

The browser's event loop coordinates tasks such as running a script or calling a timer callback. The code in the current task runs until the task is complete. Long synchronous work can delay other tasks and keep the page from responding.

Promise handlers and async function continuations run as microtasks when they are ready. The browser drains the microtask queue after the current task finishes and the stack is empty. Any microtasks added during that checkpoint run before the browser moves on to another task.

The browser manages timer delays and network I/O. A timer makes its callback eligible to run in a later task. A promise handler gets queued as a microtask when the relevant promise settles.

console.log("Start");

setTimeout(() => {
  console.log("Inside setTimeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Inside Promise");
});

console.log("End");

Final output

Start
End
Inside Promise
Inside setTimeout

#16) Primitive Values and Object References

Primitive values include strings, numbers, bigints, booleans, symbols, null, and undefined. A primitive value is immutable. Assigning it to another variable copies the value. Reassigning either variable only changes that variable.

let oldProfile = "Front End Developer";
let newProfile = oldProfile;

newProfile = "Full Stack Developer";
console.log(oldProfile); // "Front End Developer"

Arrays and functions are objects in JavaScript. When you assign an object to another variable, both variables refer to the same object. A property change is visible through both variables if the change is allowed. Reassigning one variable leaves the other variable's reference in place.

const arr = [1, 2, 3, 4, 5];
let change = arr;

change[0] = 8888;
console.log(arr); // [8888, 2, 3, 4, 5]

change = [0];
console.log(arr); // [8888, 2, 3, 4, 5]

#17) `Destructuring`, `Spread operator`, and `Rest operator`

>>1️⃣ Destructuring (Extracting Values)

--Destructuring helps you Extract values from arrays or objects easily.  

---👉 Array Destructuring Example:

const numbers = [1, 2, 3];
const [first, second, third] = numbers;

console.log(first);  // 1
console.log(second); // 2
console.log(third);  // 3

Instead of writing `numbers[0]`, `numbers[1]`, etc., destructuring makes it shorter and cleaner.  

--👉 Object Destructuring Example:

const person = { name: "Yashu", age: 22 };
const { name, age } = person;

console.log(name); // "Yashu"
console.log(age);  // 22

You can directly extract values from objects without `person.name` or `person.age`.  


>>2️⃣ Spread Operator (`...`) (Expanding)

The spread operator (...)  mainly used for copying, merging or passing the values and it is also used to expand the values of an array or object.


--👉 Copying an Array

const arr1 = [1, 2, 3];
const arr2 = [...arr1];  // Creates a copy

arr2.push(4);
console.log(arr1); // [1, 2, 3]  (Original array remains unchanged)
console.log(arr2); // [1, 2, 3, 4]  

--👉 Copying the object

const user = { name: "Yashu", age: 24 };
const newUser = { ...user };

console.log(newUser);  
// Output: { name: "Yashu", age: 24 }


---👉 Merging Two Arrays

const boys = ["Yash", "Ram"];
const girls = ["Chiku", "Priya"];
const all = [...boys, ...girls];

console.log(all); // ["Yash", "Ram", "Chiku", "Priya"]

---👉 Merging Two objects

const userDetails = {
  name: "Yash",
  age: 23
};

const jobDetails = {
  role: "Full Stack Developer",
  salary: "₹12 LPA"
};


const fullProfile = {
  ...userDetails,
  ...jobDetails
};

console.log(fullProfile);

---👉 Passing values

let nums = [10, 20, 30];

function add(a, b, c) {
  console.log(a + b + c);
}

add(...nums);  // 👈 spreading array as individual args
// Output: 60

---👉 Expanding an Object

const user = { name: "Yash", age: 22 };
const updatedUser = { ...user, city: "Nagpur" };

console.log(updatedUser); // { name: "Yash", age: 22, city: "Nagpur" }


>3️⃣ Rest Operator (`...`) (Collecting)

The Rest Operator is used to collect multiple values into an array.  

---👉 Function with Multiple Arguments (Rest Operator)

function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3, 4)); // 10

Here, `...numbers` collects all arguments into an array `[1, 2, 3, 4]`.  

----👉 Destructuring with Rest Operator

const fruits = ["Apple", "Mango", "Banana", "Grapes"];
const [first, second, ...remainingFruits] = fruits;

console.log(first); // "Apple"
console.log(second); // "Mango"
console.log(remainingFruits); // ["Banana", "Grapes"]

Here, `...remainingFruits` collects all remaining elements into an array.  

>>> Simple Trick to Remember:

- Destructuring → Extracting values (`{}` or `[]`)  
- Spread (`...`) → Copy, Merge, Passing, Expanding - the values
- Rest (`...`) → Collecting values

#18)Naming conventions

> 1. Camel Case

- Usage: This convention is commonly used for variable names, function names and method names.
- Camel Case is a naming convention in which the first word starts with a lowercase letter, 
and all subsequent words start with an uppercase letter.
- Example: userName

  let userName = "Yashu";       // Variable
  function calculateTotal() {   // Function
      return total;
  }

> 2. Pascal Case

- Usage: Often used for class names and constructor functions.
- Pascal Case is a naming convention where each word starts with an uppercase letter, including 
the first word.
- Example:UserProfile

  class UserProfile {                 // Class
      constructor(name: string) {
          this.name = name;
      }
  }


> 3. Snake Case

- All letters are lowercase, and words are separated by underscores.
- Usage: This convention is frequently used in variable names in some languages, particularly Python and Ruby.

- Example:user_name

  ```python
  user_name = "Yashu"       # Variable in Python
  total_price = 100         # Another example
  ```

> 4. Kebab Case

- Definition: All letters are lowercase, and words are separated by hyphens.
- Usage: Commonly used in URLs and CSS class names.

- Example:main-header

  ```css
  .main-header {             CSS Class 
      font-size: 24px;
  }
  ```

>5. Uppercase Snake Case

- Usage: Typically used for constants.

- Example:MAX_USERS , API_URL


  const MAX_USERS = 100;     // Constant
  const API_URL = "https://api.example.com"; // Another example API_URL


> Descriptive Names

- Using full words to describe the purpose of a variable or function rather than 
abbreviations or short forms.

- Example:

  function calculateAreaOfCircle(radius) { // Descriptive function name
      return Math.PI * radius * radius;
  }

--In React and TS 

- Kebab Case for Folders: Use `kebab-case` for folder names. It’s simple, readable, and widely 
used in React and TypeScript projects.  
  Example: `user-profile`, `api-services`.

- Pascal Case for Files: Use `PascalCase` for file names, especially for React components. 
  - Example: `UserProfile.tsx`, `Header.tsx`.

#19)Loops

---1)For Loop

The for loop is used to repeat a block of code a specific number of times.

 for(let f=1;f<=10;f++){
   console.log("For Loop",f);
 }

--2)While Loop

 The while loop repeats a block of code as long as a condition is true.

 let w2=1;

 while(w2<=5){
   console.log("While Loop",w2);
   w2++
 }

--3)Do While loop

 The do while loop executes the code block once before checking the condition, then repeats as long as the condition is true.

 let d=1;

 do{
 console.log("Do While Loop",d);
 d++;
 }while(d<=8)

--4)For in loop ( For in loop for object )

 for...in visits an object's enumerable string keys, including inherited keys.

 const info={
   name:"yash mishra",
   role:"front end developer",
   age:"21"
 }

 for (let key in info){
   console.log(key);
 }

 for (let key in info){
   console.log(info[key]);
 }

 for (let key in info){
   console.log(`${key}:${info[key]}`);
 }

>Important Info

??? Can we use a for in loop for an array?

If we use for in with an array, it gives us the index numbers instead of the array values. If we need array values,
we need to use it this way: console.log(arr[a]) instead of console.log(a).

--5)For of loop (use for array)

 let arr = ["Yash", 21, "Developer"];

 for (let a of arr) {
   console.log(a);
 }

??? Can we use for of loop with objects?

Ans=>we cannot use a for...of loop directly with objects because for...of is designed to iterate over iterable objects, like 
arrays, strings, maps, and sets. Plain objects are not iterable by default. However, you can use for...of with them indirectly
by iterating over their properties using methods like Object.keys(), Object.values(), or Object.entries()

example : 

for (let value of Object.values(info)) {
  console.log(value);
}

>Objects: Use for...in to iterate over keys.
>Arrays/Iterables: Use for...of to iterate over values.

--6)ForEach vs forOf loop

forEach(value,index,array)

- Array.prototype.forEach() calls a callback for array elements and passes each element's index. Its callback cannot use break or continue to control the iteration.

- `for...of`** is for iterables, including arrays, strings, etc. In a `for...of` loop, we can use `continue` and `break
` statements but cannot directly access the index number (unless using `Array.entries()`).

--ForEach Example

let arr = ['Yash', 'Ram', 'Hello'];

arr.forEach((value, index) => {
  console.log(`${index}:${value}`);
});

 Output:
 Index: 0, Value: Yash
 Index: 1, Value: Ram
 Index: 2, Value: Hello

 --for of loop

 1)
 let arr=[1,2,"Yash",4,"Bro"];

  for(let a of arr){
   console.log(a)
 }

 Output:
 1
 2
 Yash
 4
 Bro

2)let str = "Yash";

str.forEach((value) => {
  console.log(value);
});

Output
Y
a
s
h


3)
let str = "Yash";

for (let char of str) {
  if (char === 's') {
    console.log('Found "s", terminating the loop.');
    break;  // Exit the loop
  }
  console.log(char);
}

Output:

Y
a
Found "s", terminating the loop.

4)
let str = "Yash";

for (let char of str) {
  if (char === 's') {
    console.log('Skipping "s".');
    continue;  // Skip the rest of the loop for this iteration
  }
  console.log(char);
}

Output:
Y
a
Skipping "s".
h

5)
let arr = ['Yash', 'Ram', 'Hello'];

for (let [index, value] of arr.entries()) {
  console.log(`Index: ${index}, Value: ${value}`);
}

 Output:
 Index: 0, Value: Yash
 Index: 1, Value: Ram
 Index: 2, Value: Hello


#20)Type Coercion vs Type Casting and Concatenation

>Coerces

--- Type Coercion (Automatic Conversion)

Type coercion is when JavaScript automatically converts one data type to another behind your back, without you asking for it.

Example:

"5" * 2  // JS converts "5" (string) to 5 (number) → result is 10
"3" + 1  // JS sees a string, so it makes 1 into "1" → result is "31"

You didn’t tell JS to do this—it did it by itself. That’s type coercion.


---Type Casting (Manual conversion)

Type casting means YOU manually convert one type to another data type using methods like `Number()`, `String()`, etc.

Example:

Number("5") + 2 // You manually converted "5" to 5 → result is 7
String(10) + "1" // You manually made 10 a string → result is "101"

Here, you are in control. That’s type casting.

------
?? So Are They the Same? --- No.

- Type coercion = automatic, JS decides.
- Type casting = manual, you decide.

>Concatenation vs Strings Concatenation

- Concatenation refers to the process of combining two or more values.
- String concatenation specifically means joining two or more strings together to form a single string.

#21)Recursion and Backtracking

>>Recursion
Recursion is a programming technique in which a function calls itself to solve a problem by breaking it down into smaller subproblems, continuing until a base case is reached.

>>Backtracking
Backtracking is a method where we try all possible options. If one option doesn’t lead to a valid solution, we go back and try a 
different one. We continue this process until we find the correct solution.


>>>Print Hello word till n time

--Using normal loop

let print = (n) => {
  for (let a = 1; a <= n; a++) {
    console.log("Hello");
  }
};

print(5);

--Using Recursion

let print = (n) => {
  if (n === 0) return;
  console.log("Hello");
  print(n - 1);
};

print(5);

>>>n to 1

--Normal using for loop

let printToN = (n) => {
  for (let a = n; a > 0; a--) {
    console.log(a);
  }
};

printToN(5);

--Using Recursion

let see = (num) => {
  if (num===0) return;
  console.log(num);
  see(num-1);
};

see(5);

>>1 to n

--Normal loop

let oneToN = (n) => {
  for (let a = 1; a <= n; a++) {
    console.log(a);
  }
};

oneToN(5);

--Using Recursion

let seeTwo = (num) => {
  if (num===0) return;
  seeTwo(num-1);
  console.log(num);
};

seeTwo(5);

>>sum of number

--Normal Loop

let sum = (n) => {
  let total = 0;
  for (let a = 1; a <= n; a++) {
    total = total + a;
  }
  return total;
};

console.log(sum(5));

--Using Recursion

let sumRecursion = (n) => {
  if (n === 1) return 1;
  return n + sumRecursion(n - 1);
};

console.log(sumRecursion(5));


>>>Fibo number till n

--Using loop

let fiboNumber = (n) => {
  if(typeof n!=="number"){
    return "Please enter a valid number"
  }
  if (n <= 0) return [];
  if (n === 1) return [0];

  let storeFiboNum = [0, 1];

  for (let a = 2; a < n; a++) {
    storeFiboNum.push(storeFiboNum[a-2]+storeFiboNum[a-1]);
  }

  return storeFiboNum;
};

console.log(fiboNumber(10));

TC:O(n)
SC:O(n)

--using recursion

let fibo = (n) => {
  if (typeof n !== "number") {
    return "Please enter a valid number";
  }

  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  let printFiboNum = fibo(n - 1);

  printFiboNum.push(
    printFiboNum[printFiboNum.length - 2] +
    printFiboNum[printFiboNum.length - 1]
  );
  return printFiboNum;
};

console.log(fibo(10));

TC:O(n)
SC:O(n)

#22)Function currying.
Function currying is a technique in JavaScript where a function with multiple arguments is transformed into a sequence of nested 
functions, each taking a single argument one at a time.
->>Instead of passing all arguments at once, we pass them one by one through chained function calls.

---Normal way 

let normalFunction = (a, b, c, d) => {
  return a + b + c + d;
};

let normalFunctionResult = normalFunction(1, 2, 3, 4);

console.log(normalFunctionResult); //10

---Using Function Currying

let functionCurrying = (a) => {
  return function (b) {
    return function (c) {
      return function (d) {
        return a + b + c + d;
      };
    };
  };
};

let resultFunctionCurrying = functionCurrying(1)(2)(3)(4);
console.log(resultFunctionCurrying); //10


---Infinity Function Currying

let infinityFunctionCurrying = (a) => {
  return function (b) {
    if (b === undefined) {
      return a;
    } else {
      return infinityFunctionCurrying(a + b);
    }
  };
};

let resultInfinityFunctionCurrying = infinityFunctionCurrying(1)(2)(3)(4)();
console.log(resultInfinityFunctionCurrying); //10


#23)Higher Order Function in Javascript
A function is called higher-order if: It takes another function as an argument (callback) OR It returns another function.
Examples: map(), filter(), reduce(), forEach(),sort().

-->for...of is NOT a higher-order function.It’s just a looping construct (syntax provided by JavaScript), not a function that takes another function.

const companies = [
  { name: "Google", category: "Product Based", start: 1981, end: 2004 },
  { name: "Amazon", category: "Product Based", start: 1992, end: 2008 },
  { name: "Paytm", category: "Product Based", start: 1999, end: 2007 },
  { name: "Coforge", category: "Service Based", start: 1989, end: 2010 },
  { name: "Mindtree", category: "Service Based", start: 1989, end: 2010 },
];

const ages = [33, 12, 20, 16, 5, 54, 21, 44, 61, 13, 15, 45, 25, 64, 32];

>Normal for loop
for (let a = 0; a < companies.length; a++) {
  if (companies[a].name === "Paytm") {
    break;
  } else {
    console.log(companies[a]);
  }
}

>For...of loop
We can use break and continue in a for...of loop. However, we cannot use "return" directly in a for...of loop 
unless it is inside a function. If the loop is inside a function, then the return statement can be used to return a value.

---Example
for(let company of companies ){
 if(company.name==="Paytm"){
  continue;
 }
 else{
   console.log(company.name);
 }
}

>forEach
We cannot use break or continue with forEach. These keywords only work with traditional loops like for, while,
or do...while. Also, forEach does not return anything. If we want to return a new array or value, we should use 
map, filter, or reduce instead

---Example
array.forEach((element,index,array)=>{
   console.log(array);
})

companies.forEach((company, index, array) => {
  console.log(company);
});

>filter
--The main difference is that filter() returns and creates a new array, but forEach() doesn’t.

---Example
let data=companies.filter((company) => {
  return company.category === "Service Based";
});

console.log(data);

>map

map() builds a new array from the values returned by its callback. filter() selects the elements that pass a condition.
That’s why JavaScript provides separate higher-order functions for different tasks like map
for transforming, filter for selecting, and forEach for looping.

---Example
let doubledAges=ages.map((age)=>{
  return age*2
})

console.log(doubledAges);

----------------------------------------------------------
>Major difference between filter and map

let arr = [1, 2, 3, 4];

let evens = arr.filter(function(num) {
  if (num % 2 === 0) {
    return true;  // keep it
  } else {
    return false; // remove it
  }
});

console.log(evens); // [2, 4]  <<<--------------


let evensUsingMap = arr.map(function(num) {
  if (num % 2 === 0) {
    return num;     // keep value
  } else {
    return undefined; // try to "remove" it
  }
});

console.log(evensUsingMap); // [undefined, 2, undefined, 4]   <<<<<<<<<<<<<<<--------------- main difference

--Second Example 

let arr = [1, 2, 3, 4, 5];

let filt = arr.filter((value) => {
  if (value !== 2) {
    return value;
  }
});

console.log(filt); //[1, 3, 4, 5] <<<--------------

let usingMap = arr.map((value) => {
  if (value !== 2) {
    return value;
  }
});

console.log(usingMap); //[1, undefined, 3, 4, 5] //<<<<<<<<<<<<<<<--------------- main difference

----------------------------------------------------------

>sort
---With the help of sort we sort the  element Ascending or Descending order

---Syntax
let data=array.sort((a,b)=>{
   return a-b (For Ascending)
   return b-a (For Descending)
})

---Example
let filterAge = ages.sort((a, b) => {
  // return a-b
  return b - a;
});

console.log(filterAge);

let filterCompanies = companies.sort((a, b) => {
  // return a.start-b.start
  return b.start - a.start;
});

console.log(filterCompanies);

>reduce
reduce() is a powerful method used on arrays to reduce the array to a single value — like a total, average, merged object, etc.
It goes element by element and carries forward a result (called accumulator) until it's done with the whole array.

Simple explanation : Reduce the element of an array to a single value

--Syntax
array.reduce((accumulator, currentValue, index, array) => {
  // logic
}, initialValue);


---Only 2 things you REALLY need to care about:

=>accumulator = value carried from the previous step

=>currentValue = the current element of the array

=>initialValue = (optional) starting value of the accumulator

--Example:

let total = ages.reduce((total, currentValue) => {
  return total + currentValue;
}, 0);

console.log(total);

#24)🍰 `slice()` vs 🍕 `splice()` in JavaScript:


--- 1️⃣ `slice()` – Non-destructive, makes a copy


let arr = [1, 2, 3, 4, 5];
let sliced = arr.slice(1, 4);
console.log(sliced); // 👉 [2, 3, 4]
console.log(arr);    // 👉 [1, 2, 3, 4, 5] ✅ Original remains


  ✅ Doesn’t modify original array
  🧠 Syntax: `array.slice(start, end)` (end is exclusive)
  📦 Returns a shallow copy of the portion


--- 2️⃣ `splice()` – Destructive, changes original array


let arr = [1, 2, 3, 4, 5];
let spliced = arr.splice(1, 2);
console.log(spliced); // 👉 [2, 3]
console.log(arr);     // 👉 [1, 4, 5] ❌ Original changed

  ❌ Modifies original array
  🧠 Syntax: `array.splice(startIndex, deleteCount, ...replacementItems)`
  🧨 Can delete, insert, or replace items


--- 3️⃣ Use `slice()` when:

  You want to extract a piece of the array
  You don't want to touch the original array
  Works great for copying arrays or strings


--- 4️⃣ Use `splice()` when:

  You want to edit the array (insert, remove, replace)
  You’re okay with changing the original array


--- 5️⃣ Visual Difference Table 📊

| Feature        | `slice()`           | `splice()`                     |
| -------------- | ------------------- | ------------------------------ |
| Changes array? | ❌ No               | ✅ Yes                        |
| Return value   | New array           | Removed items (array)          |
| Use case       | Copying, extracting | Inserting, deleting, replacing |
| Syntax         | `slice(start, end)` | `splice(start, count, items)`  |


#25)  Throttling and  Debouncing

>🔁 Throttling:

=> It depends on the event, but limits how frequently the function runs.
=> Even if the event is triggered 100 times, throttling lets the function run
 only once in a specific time (like every 1 second).

👉 Example:
1)
You scroll continuously → the event fires constantly → throttling runs the function every 1s (e.g., update scroll position).

2)
If you're using GPS to track a delivery boy’s location, it doesn't make sense to update the map every millisecond 😤 — it’ll kill battery and waste network calls.
So we throttle the location update API to fire every 5 seconds, even if GPS sends updates more frequently.

>⏳ Debouncing:

=> It depends on the event, but waits for the user to stop triggering it.
=> If the event keeps firing, the function never runs. It runs **only after a pause (when no event triggers for X ms).

👉 Example:
Typing in a search bar → debounce waits till you stop typing → runs the search function after 500ms of silence.


> In simple language :

Throttling means the function can run at most once every specific time, even if the event keeps 
triggering. Debouncing means the function runs only **after the event has stopped for a certain time.

*/
