/*
# JavaScript Interview Questions

--Total: 56 Questions

## Language basics

# 1) What is the difference between implicit type coercion and explicit conversion? Predict the value and type of each result.

console.log("10" + 5);
console.log("10" - 5);
console.log(Number("10") + 5);

# 2) How do var, let, and const differ in scope and reassignment?

# 3) What’s the difference between for...in and for...of? What does each loop give you?

# 4) Use for...of to print each property name and its value from the user object. Print "name Yash" and "age 23" on separate lines.

const user = { name: "Yash", age: 23 };

# 5) What is the difference between == and ===? What do these comparisons return?

console.log("5" == 5);
console.log("5" === 5);

# 6) What does this code log? Explain how assigning a primitive value differs from assigning an object to another variable.

let count = 10;
const snapshot = count;
count++;

const application = { status: "saved" };
let current = application;
current.status = "applied";
current = { status: "draft" };

console.log(snapshot, count);
console.log(application.status, current.status);

# 7) What is the difference between undefined and null? Predict the output.

const preferences = { theme: null };

console.log(preferences.language);
console.log(preferences.theme);

# 8) What is NaN, and how does Number.isNaN() check for it? Predict the output.

console.log(Number("fast"));
console.log(Number.isNaN("fast"));
console.log(Number.isNaN(Number("fast")));

# 9) What happens when JavaScript assigns a value to an undeclared name? Compare a non-strict script with strict mode or an ES module.

# 10) What does optional chaining (?.) do? Predict what both lines print.

const dashboard = { stats: { count: 0 } };

console.log(dashboard.stats?.count);
console.log(dashboard.notifications?.count);

# 11) What is the difference between ?? and || when choosing a fallback value? Which one keeps a valid count of zero?

const count = 0;

console.log(count ?? 10);
console.log(count || 10);

## Scope and execution

# 12) What is lexical scope? Which message does showMessage() print?

const message = "outside";

function showMessage() {
  console.log(message);
}

function run() {
  const message = "inside";
  showMessage();
}

run();

# 13) What is the temporal dead zone? Predict what happens at each console.log call.

function checkScope() {
  console.log(count);
  var count = 1;

  {
    console.log(count);
    let count = 2;
  }
}

checkScope();

# 14) How does hoisting affect a function declaration and a function expression assigned to const? Run each snippet on its own. What changes in the second snippet if you use var?

--Snippet A

console.log(greet());

function greet() {
  return "Hello";
}

--Snippet B

console.log(greet());

const greet = function () {
  return "Hello";
};

# 15) What is the global execution context in a classic browser script?

# 16) What is the call stack? Trace what happens when outer() calls inner().

function outer() {
  console.log("outer starts");
  inner();
  console.log("outer ends");
}

function inner() {
  console.log("inner runs");
}

outer();

# 17) What is a closure? Implement createCounter() so that each call creates an independent counter.

const first = createCounter();
const second = createCounter();
console.log(first());  // 1
console.log(first());  // 2
console.log(second()); // 1

# 18) Predict the output of these timer loops. Explain why the callbacks see different values and how you would fix the var version.

for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 0);
}

# 19) How does JavaScript determine this for regular functions and arrows? Predict the three outputs.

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

# 20) How do call(), apply(), and bind() differ? Use each one to invoke greet with the given user and pass "Hello" as the argument.

const user = { name: "Yash" };

function greet(greeting) {
  return greeting + ", " + this.name;
}

## Objects, arrays, and collections

# 21) Use object spread to merge defaults and preferences into a new object. When a property is present in both objects, keep the value from preferences.

const defaults = { theme: "light", language: "en", notifications: true };
const preferences = { theme: "dark", notifications: false };

# 22) Use destructuring to extract theme and collect the other properties in a separate object.

const settings = { theme: "dark", language: "en", notifications: false };

# 23) Write formatUser() using parameter destructuring. If email is missing, use "N/A". Given { name: "Alice", age: 25 }, return "Alice,25,N/A".

# 24) Write multiply() so the first argument is the multiplier and the remaining arguments are collected with a rest parameter. Multiply each of those values by the multiplier and return their sum. For multiply(2, 3, 4, 5), return 24.

# 25) What is the difference between slice() and splice()? Use one to copy the middle two items and the other to replace those items with "updated".

const items = ["start", "draft", "review", "end"];

# 26) What is the difference between a shallow copy and a deep copy? Show how changing a nested property affects the original object in each case.

const user = { name: "Yash", address: { city: "Delhi" } };

# 27) What does structuredClone() do with a Date or an object with a function-valued property?

# 28) How do map(), filter(), and reduce() differ? Use them to get the paid order IDs and the total paid amount.

const orders = [
  { id: 101, amount: 40, paid: true },
  { id: 102, amount: 25, paid: false },
  { id: 103, amount: 60, paid: true },
];

# 29) When would you use find(), some(), or every()? Find the first application still in progress, check whether any application is rejected, and check whether all applications are saved.

const applications = [
  { id: 101, status: "saved" },
  { id: 102, status: "in-progress" },
  { id: 103, status: "rejected" },
];

# 30) Use a Set to remove duplicate IDs. Keep the order in which the IDs first appear.

const selectedIds = [101, 102, 101, 103];

# 31) Use a Map to look up users by ID. Store the users below in the map, then look up ID 102.

const users = [
  { id: 101, name: "Asha" },
  { id: 102, name: "Ravi" },
];

# 32) How do you use flat() to flatten a nested array by one level or by every level?

const values = [1, [2, [3, 4]], 5];

# 33) Write a function that flattens an array by one level without using flat().

const values = [1, [2, [3, 4]], 5];

## Prototypes and classes

# 34) How does JavaScript look up a property through the prototype chain? Show how to create an object with a given prototype and tell whether a property is own or inherited.

# 35) How do you create an object from a JavaScript class? Define a Notification class whose constructor stores a message, then create an instance.

# 36) How do extends and super work in JavaScript? Write a subclass that calls its parent constructor and overrides a method.

# 37) What is encapsulation in JavaScript? Give a short example.

# 38) What is abstraction in JavaScript? Give a short example.

# 39) What is polymorphism in JavaScript? Give a short example.

## Asynchronous JavaScript

# 40) What is a callback? Write a function that takes another function as an argument, calls it, and prints its result.

# 41) What is callback hell, and how can you avoid it?

# 42) What is a Promise? What are its states, and when do you use then() and catch()?

# 43) What does an async function return? What happens when it reaches await?

# 44) How does the browser event loop work? Predict the order of the console messages. Explain when the promise handler and timer callback run.

console.log("start");

setTimeout(() => console.log("timer"), 0);
Promise.resolve().then(() => console.log("promise"));

console.log("end");

# 45) How do Promise.all() and Promise.allSettled() handle one fulfilled promise and one rejected promise? Which would you use when every request is required, and which would you use when partial results are useful?

Use getRequests() to make a fresh pair of promises for each method.

function getRequests() {
  return [
    Promise.resolve("Yash"),
    Promise.reject(new Error("Notifications unavailable")),
  ];
}

# 46) Why can this function log "Done" before the requests finish? Rewrite it so it logs only after all requests succeed, first one at a time and then concurrently.

async function loadUsers(ids, loadUser) {
  ids.forEach(async (id) => {
    await loadUser(id);
  });
  console.log("Done");
}

# 47) Use fetch() with async/await to request a user from https://jsonplaceholder.typicode.com/users/1 and log the user's name. Show how you handle a failed request or invalid JSON.

## Browser JavaScript

# 48) What is debouncing? Implement a debounce function that runs after calls stop for a given delay. Make sure it passes along the latest arguments and keeps the caller's this.

# 49) What is throttling? Give a frontend example where it is useful.

# 50) What is event delegation? Add one click listener to the list so it logs an application ID when you click a button or the span inside it. Explain event.target and event.currentTarget.

<ul id="applications">
  <li><button type="button" data-application-id="101"><span>View</span></button></li>
</ul>

# 51) How do localStorage, sessionStorage, and cookies differ in lifetime and whether the browser sends them with HTTP requests? Which would you use for a theme preference, a draft in the current tab, and a server session ID?

# 52) How do you handle a form submission in plain JavaScript without reloading the page? Add a list item using the trimmed application title. Show an error for empty or whitespace-only input. The form should also work when the user presses Enter.

<form id="application-form">
  <label for="title">Application title</label>
  <input id="title" name="title">
  <button type="submit">Add application</button>
</form>
<p id="form-message" role="status"></p>
<ul id="applications"></ul>

## Modules and frontend tooling

# 53) How do ES modules and CommonJS share code between files? Show how you would export and import the same function in each module system in Node.js.

# 54) What is JSX, and why is it transformed before the browser runs the code?

# 55) What is the difference between a transpiler and a bundler?

# 56) What does Vite do in a frontend project, and where does Node.js fit when you use it?

// See dsa/questions.js and dsa/answers.js for algorithm practice.
*/
