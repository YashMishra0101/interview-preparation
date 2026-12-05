/*
# JavaScript Interview Questions

# Note
> Practice explaining the behavior behind each answer. See answers.js for the matching explanations and concepts.js for longer notes.

--Total: 26 Questions

# 1) When does JavaScript coerce types? Explain the difference between == and ===, then predict the values and types below.

console.log("10" + 5);
console.log("10" - 5);
console.log("5" == 5);
console.log("5" === 5);

# 2) How do var, let, and const differ in scope, hoisting, and reassignment? Predict the result of each line that runs.

function checkScope() {
  console.log(count);
  var count = 1;
  {
    console.log(count);
    let count = 2;
  }
}

checkScope();

# 3) What is the difference between for...in and for...of? How would you use for...of to iterate over the keys and values of a plain object?

# 4) Use destructuring, rest, and spread to work with these settings.

const defaults = { theme: "light", language: "en", notifications: true };
const preferences = { theme: "dark", notifications: false };

Merge the objects so preferences take precedence. Then extract theme and collect the remaining properties into a separate object.

# 5) What is the difference between slice() and splice()? Given the array below, extract the middle two items without mutating it, then replace those two items with "updated". Which of map(), filter(), and concat() mutate the original array?

const items = ["start", "draft", "review", "end"];

# 6) What is the difference between a shallow copy and a deep copy? Show what happens when you change a nested property in each copy. Which values can structuredClone() handle, and what happens if the object contains a function?

const user = { name: "Yash", address: { city: "Delhi" }, createdAt: new Date() };

# 7) What is a closure, and how is it related to lexical scope? Implement createCounter() so that each call creates an independent counter.

const first = createCounter();
const second = createCounter();
console.log(first());  // 1
console.log(first());  // 2
console.log(second()); // 1

# 8) How does JavaScript determine this for regular functions and arrows? Predict the three outputs.

"use strict";

const user = {
  getReceiver() {
    return this;
  },
  makeReader() {
    return () => this;
  },
};

const getReceiver = user.getReceiver;
console.log(user.getReceiver() === user);
console.log(getReceiver());
console.log(user.makeReader()() === user);

# 9) How do call(), apply(), and bind() differ? Use each one to invoke greet with the given user and pass "Hello" as the argument.

const user = { name: "Yash" };

function greet(greeting) {
  return greeting + ", " + this.name;
}

# 10) How does JavaScript look up a property through the prototype chain? Show how to create an object with a given prototype and tell whether a property is own or inherited.

# 11) How do class, new, extends, and super work together? Write a subclass that calls the parent constructor and overrides a method.

# 12) What is a callback, and how can callback hell arise? How do promises and async/await help organize dependent asynchronous operations? What does an async function return?

# 13) Explain the browser event loop, including the call stack, tasks, and microtasks. In what order does the following code log its messages?

console.log("start");

setTimeout(() => console.log("timer"), 0);
Promise.resolve().then(() => console.log("promise"));

async function run() {
  await null;
  console.log("await");
}

run();
console.log("end");

# 14) Predict the output of these timer loops. Explain why the callbacks see different values and how you would fix the var version.

for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 0);
}

# 15) Use fetch() to request a user from https://jsonplaceholder.typicode.com/users/1 and log the user's name. Show both a promise chain and an async/await version. Handle network failures, unsuccessful HTTP status codes, and invalid JSON.

# 16) When would you debounce a function, and when would you throttle it? Give a frontend example of each and implement a trailing debounce that preserves the caller's this and arguments.

# 17) What is the difference between type coercion and explicit type conversion? Predict the results of these two comparisons.

console.log([] == false);
console.log([] === false);

# 18) What is the global execution context, and what happens to the call stack when a function is called and returns?

# 19) What does this code log, and why does the saved value ref stay the same when count changes?

function outerFun() {
  let count = 10;
  const ref = count;
  console.log("Center ref", ref);

  function see() {
    count++;
    console.log("See count", count);
  }

  function seeTwo() {
    console.log("SeeTwo count", count);
    console.log("SeeTwo ref", ref);
  }

  return [see, seeTwo];
}

const [see, seeTwo] = outerFun();
see();
see();
seeTwo();

# 20) Implement a function that accepts a callback, calls it, and returns its result. Pass in a second function and log the returned value.

# 21) Solve these two exercises using parameter destructuring and rest parameters.

1. Write formatUser() using parameter destructuring. Default the email to "N/A". Given { name: "Alice", age: 25 }, return "Alice,25,N/A".
2. Write multiply() so the first argument is the multiplier. Multiply each remaining argument by it and return the sum. For multiply(2, 3, 4, 5), return 24.

# 22) What happens when JavaScript assigns a value to an undeclared name? Compare a non-strict script with strict mode or an ES module.

# 23) What are encapsulation, abstraction, and polymorphism in JavaScript? Give an example of each.

# 24) What is the difference between a JavaScript engine and a browser rendering engine? What does a just-in-time (JIT) compiler do?

# 25) What is JSX, and why is it transformed before the browser runs the code?

# 26) What do Babel and SWC do, how does bundling differ from transpilation, and where do Vite and Node.js fit into frontend development?

// See dsa/questions.js and dsa/answers.js for algorithm practice.
*/
