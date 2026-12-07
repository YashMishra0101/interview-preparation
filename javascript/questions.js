/*
# JavaScript Interview Questions

--Total: 35 Questions

# 1) What is the difference between implicit type coercion and explicit conversion? How do == and === handle types? Predict the values and types below.

console.log("10" + 5);
console.log("10" - 5);
console.log(Number("10") + 5);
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

# 6) What is the difference between a shallow copy and a deep copy? Show what happens when you change a nested property in each copy. What does structuredClone() do with a Date or a function-valued property?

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

# 12) How can callback hell arise, and how do promises and async/await help? What does an async function return? Show a small example of passing a callback to another function.

# 13) What is the global execution context, and how do the call stack, tasks, and microtasks affect the output of this browser script?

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

# 17) What does this code log? Explain how assigning a primitive value differs from assigning an object to another variable.

let count = 10;
const snapshot = count;
count++;

const application = { status: "saved" };
let current = application;
current.status = "applied";
current = { status: "draft" };

console.log(snapshot, count);
console.log(application.status, current.status);

# 18) Solve these two exercises using parameter destructuring and rest parameters.

1. Write formatUser() using parameter destructuring. Default the email to "N/A". Given { name: "Alice", age: 25 }, return "Alice,25,N/A".
2. Write multiply() so the first argument is the multiplier. Multiply each remaining argument by it and return the sum. For multiply(2, 3, 4, 5), return 24.

# 19) What happens when JavaScript assigns a value to an undeclared name? Compare a non-strict script with strict mode or an ES module.

# 20) What are encapsulation, abstraction, and polymorphism in JavaScript? Give an example of each.

# 21) What is JSX, and why is it transformed before the browser runs the code?

# 22) What do a transpiler and a bundler do? Where do Vite and Node.js fit into frontend development?

# 23) How do map(), filter(), and reduce() differ? Use them to get the paid order IDs and the total paid amount.

const orders = [
  { id: 101, amount: 40, paid: true },
  { id: 102, amount: 25, paid: false },
  { id: 103, amount: 60, paid: true },
];

# 24) When would you use a Set or a Map? Remove duplicate IDs in first-seen order, and look up the user with ID 102.

const selectedIds = [101, 102, 101, 103];
const users = [
  { id: 101, name: "Asha" },
  { id: 102, name: "Ravi" },
];

# 25) What is the difference between undefined, null, and NaN? Predict the output and explain how Number.isNaN() checks a value.

const preferences = { theme: null };
console.log(preferences.language);
console.log(preferences.theme);
console.log(Number("fast"));
console.log(Number.isNaN("fast"));
console.log(Number.isNaN(Number("fast")));

# 26) How does hoisting affect a function declaration and a function expression assigned to const? Run each snippet on its own. What changes in the second snippet if you use var?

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

# 27) How do Promise.all() and Promise.allSettled() handle one fulfilled promise and one rejected promise? Which would you use when every request is required, and which would you use when partial results are useful?

Use getRequests() to make a fresh pair of promises for each method.

function getRequests() {
  return [
    Promise.resolve("Yash"),
    Promise.reject(new Error("Notifications unavailable")),
  ];
}

# 28) Why can this function log "Done" before the requests finish? Rewrite it so it logs only after all requests succeed, first one at a time and then concurrently.

async function loadUsers(ids, loadUser) {
  ids.forEach(async (id) => {
    await loadUser(id);
  });
  console.log("Done");
}

# 29) What is event delegation? Add one click listener to the list so it logs an application ID when you click a button or the span inside it. Explain event.target and event.currentTarget.

<ul id="applications">
  <li><button type="button" data-application-id="101"><span>View</span></button></li>
</ul>

# 30) How do localStorage, sessionStorage, and cookies differ in lifetime and whether the browser sends them with HTTP requests? Which would you use for a theme preference, a draft in the current tab, and a server session ID?

# 31) What do optional chaining (?.), nullish coalescing (??), and logical OR (||) do in the code below? Predict the output. Which fallback preserves a valid count of zero?

const dashboard = { stats: { count: 0 } };

console.log(dashboard.stats?.count ?? 10);
console.log(dashboard.stats?.count || 10);
console.log(dashboard.notifications?.count ?? 10);

# 32) How do ES modules and CommonJS share code between files? Show how you would export and import the same function in each module system in Node.js.

# 33) When would you use find(), some(), or every()? Find the first application still in progress, check whether any application is rejected, and check whether all applications are saved.

const applications = [
  { id: 101, status: "saved" },
  { id: 102, status: "in-progress" },
  { id: 103, status: "rejected" },
];

# 34) How do you flatten a nested array by one level and then flatten it completely? Show how to flatten it by one level without using flat().

const values = [1, [2, [3, 4]], 5];

# 35) How do you handle a form submission in plain JavaScript without reloading the page? Add a list item using the trimmed application title. Show an error for empty or whitespace-only input. The form should also work when the user presses Enter.

<form id="application-form">
  <label for="title">Application title</label>
  <input id="title" name="title">
  <button type="submit">Add application</button>
</form>
<p id="form-message" role="status"></p>
<ul id="applications"></ul>

// See dsa/questions.js and dsa/answers.js for algorithm practice.
*/
