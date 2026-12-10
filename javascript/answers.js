/*
# JavaScript Interview Answers

# Note
> The numbering matches questions.js. Run each example separately, including any setup from the matching question.

--Total: 56 Questions

## Language basics

#Ans 1) Type coercion and explicit conversion

The results are "105" (string), 5 (number), and 15 (number).

The first + converts 5 to a string and concatenates. The subtraction converts "10" to a number implicitly. Number("10") explicitly converts it before the last addition.

#Ans 2) var, let, and const

Inside a function, var is scoped to the function. let and const are scoped to the enclosing block. You can reassign var and let bindings. const requires an initial value and prevents reassignment of the binding. An object held by a const binding can still have its properties changed.

#Ans 3) for...in vs. for...of

for...in loops over enumerable string property names, including inherited ones. for...of loops over the values of an iterable, such as an array.

#Ans 4) Using for...of with Object.entries()

Object.entries() gives you an array containing one [key, value] pair per own enumerable string property. Loop over that array and destructure each pair.

const user = { name: "Yash", age: 23 };

for (const [key, value] of Object.entries(user)) {
  console.log(key, value);
}

#Ans 5) Loose and strict equality

The first comparison returns true. Loose equality can convert operands of different types, so "5" compares equal to 5. The second comparison returns false because strict equality checks without converting the operands.

#Ans 6) Primitive values and shared object references

See concepts.js #16) for primitive and object assignments.

10 11
applied draft

snapshot keeps the original number. current and application initially refer to the same object, so assigning current.status changes the object visible through application. Reassigning current then makes it refer to a different object.

#Ans 7) undefined vs. null

The output is undefined, then null. Reading a property that is missing gives undefined. Here theme was explicitly assigned null to represent an empty value.

#Ans 8) NaN and Number.isNaN()

The output is NaN, false, true. NaN is a numeric value that can result from a failed conversion or invalid calculation. Number.isNaN() only checks whether the given value is already NaN. It does not convert strings first.

#Ans 9) Assignment to an undeclared name

If the name has no existing binding, an assignment such as total = 10 can create a property on the global object in a non-strict script. In strict mode, the assignment throws a ReferenceError. ES modules run in strict mode automatically.

#Ans 10) Optional chaining

The first line prints 0. The second line prints undefined. Optional chaining stops that part of the property access when the value on its left is null or undefined.

#Ans 11) Nullish coalescing vs. logical OR

The lines print 0 and 10. ?? uses its fallback only for null or undefined. || uses its fallback for any falsy value, including 0, false, and an empty string.

## Scope and execution

#Ans 12) Lexical scope

It prints "outside". JavaScript resolves the name using the scopes where showMessage() was defined. The message variable inside run() belongs to run() and is outside showMessage()'s scope.

#Ans 13) Temporal dead zone

The first log prints undefined because the function's var binding exists and starts as undefined before the assignment. The second log throws a ReferenceError. The inner let shadows the outer count throughout the block, but its binding stays uninitialized until the declaration runs. That part of the block is the temporal dead zone.

#Ans 14) Function declarations and expressions

See concepts.js #11) for function hoisting and #12) for the temporal dead zone.

Snippet A logs "Hello". Snippet B throws a ReferenceError because the const binding has yet to be initialized. With var, the binding holds undefined before assignment, so calling it throws a TypeError.

#Ans 15) Global execution context

The global execution context is the context in which the browser runs a classic script's top-level code. Before the statements run, JavaScript prepares the script's declarations. Top-level function declarations are available, var bindings start as undefined, and let and const bindings stay uninitialized until their declarations are evaluated. ES modules have their own top-level scope.

#Ans 16) Call stack

The output is "outer starts", "inner runs", then "outer ends".

The call stack tracks execution contexts in last-in, first-out order. Calling outer() puts its context on the stack. Calling inner() puts another context on top and pauses outer(). When inner() returns, its context comes off the stack and outer() resumes. The outer() context comes off the stack when it returns.

#Ans 17) Closures

A closure lets a function keep access to bindings from its surrounding scope. Each call to createCounter() creates a separate count binding that stays accessible to the increment function.

function createCounter() {
  let count = 0;

  return function increment() {
    count += 1;
    return count;
  };
}

#Ans 18) Loop bindings and asynchronous callbacks

The first loop logs 3, 3, 3. All callbacks close over the same var binding, and the loop has already assigned 3 by the time the callbacks run. The second loop logs 0, 1, 2 because a let declaration in the loop header creates a separate binding for each iteration.

Switch var to let, as in the second loop. If var must stay, capture its current value in a block-scoped constant for each callback.

for (var i = 0; i < 3; i++) {
  const index = i;
  setTimeout(() => console.log(index), 0);
}

#Ans 19) this in regular and arrow functions

The output is true, undefined, true.

For a regular function, this depends on how it is called. Calling user.getReceiver() supplies user as the receiver. Calling the detached function as getReceiver() supplies undefined in strict mode. An arrow function captures this from its surrounding scope. The arrow returned by user.makeReader() keeps the this of that method call.

#Ans 20) call(), apply(), and bind()

call() invokes the function immediately with individual arguments. apply() also invokes it immediately and accepts the arguments as an array or other array-like object. bind() returns a new function with a fixed receiver and optionally prefilled arguments for a later call.

console.log(greet.call(user, "Hello"));     // "Hello, Yash"
console.log(greet.apply(user, ["Hello"]));  // "Hello, Yash"

const greetUser = greet.bind(user, "Hello");
console.log(greetUser());                  // "Hello, Yash"

## Objects, arrays, and collections

#Ans 21) Merging objects with spread

const settings = { ...defaults, ...preferences };

console.log(settings); // { theme: "dark", language: "en", notifications: false }

The later spread wins when both objects supply the same key.

#Ans 22) Object destructuring and rest

const { theme, ...remainingSettings } = settings;

console.log(theme);             // "dark"
console.log(remainingSettings); // { language: "en", notifications: false }

#Ans 23) Parameter destructuring

function formatUser({ name, age, email = "N/A" }) {
  return [name, age, email].join(",");
}

console.log(formatUser({ name: "Alice", age: 25 })); // "Alice,25,N/A"

#Ans 24) Rest parameters

function multiply(multiplier, ...numbers) {
  return numbers.reduce((sum, number) => sum + multiplier * number, 0);
}

console.log(multiply(2, 3, 4, 5)); // 24

The rest parameter collects the arguments after multiplier into the numbers array.

#Ans 25) slice() vs. splice()

const middle = items.slice(1, 3);
console.log(middle); // ["draft", "review"]

const removed = items.splice(1, 2, "updated");
console.log(removed); // ["draft", "review"]
console.log(items);   // ["start", "updated", "end"]

slice() returns a new array and excludes the end index. splice() changes the input array and returns the removed elements. Its second argument is the number of elements to remove.

#Ans 26) Shallow and deep copies

const shallow = { ...user };
const deep = structuredClone(user);

shallow.address.city = "Pune";
deep.address.city = "Mumbai";

console.log(user.address.city); // "Pune"
console.log(deep.address.city); // "Mumbai"

A shallow copy creates a new outer object and shares its nested references. A deep copy creates independent copies of supported nested values.

#Ans 27) structuredClone() limits

structuredClone() copies a Date as a new Date with the same timestamp. An own enumerable function-valued property causes a DataCloneError.

const original = new Date(0);
const copied = structuredClone(original);

console.log(copied instanceof Date); // true
console.log(copied.getTime());       // 0
console.log(copied === original);    // false

#Ans 28) map(), filter(), and reduce()

See concepts.js #23) for map(), filter(), and reduce(). In this exercise, filter() selects the paid orders, map() extracts their IDs, and reduce() adds their amounts. The initial value of 0 makes the total zero when no orders are paid.

const paidOrders = orders.filter((order) => order.paid);
const paidIds = paidOrders.map((order) => order.id);
const paidTotal = paidOrders.reduce((total, order) => total + order.amount, 0);

console.log(paidIds);   // [101, 103]
console.log(paidTotal); // 100

#Ans 29) find(), some(), and every()

find() returns the first element that matches the condition, or undefined if none matches. some() checks whether at least one element matches. every() checks whether all elements match.

const inProgress = applications.find((item) => item.status === "in-progress");
const hasRejected = applications.some((item) => item.status === "rejected");
const allSaved = applications.every((item) => item.status === "saved");

console.log(inProgress);  // { id: 102, status: "in-progress" }
console.log(hasRejected); // true
console.log(allSaved);    // false

#Ans 30) Removing duplicates with Set

A Set stores unique values in insertion order. Spreading it into an array gives the unique IDs in that order.

const uniqueIds = [...new Set(selectedIds)];
console.log(uniqueIds); // [101, 102, 103]

#Ans 31) Looking up records with Map

A Map stores values by key. Use each user's ID as the key and the complete user object as the value.

const usersById = new Map(users.map((user) => [user.id, user]));
console.log(usersById.get(102)); // { id: 102, name: "Ravi" }

#Ans 32) Flattening with flat()

flat() returns a new array. The default depth is 1, and Infinity removes all nesting.

console.log(values.flat());         // [1, 2, [3, 4], 5]
console.log(values.flat(Infinity)); // [1, 2, 3, 4, 5]

#Ans 33) Flattening one level with a loop

When an item is an array, append its immediate children. Otherwise, append the item itself.

function flattenOneLevel(items) {
  const result = [];

  for (const item of items) {
    if (Array.isArray(item)) {
      for (const child of item) {
        result.push(child);
      }
    } else {
      result.push(item);
    }
  }

  return result;
}

console.log(flattenOneLevel(values)); // [1, 2, [3, 4], 5]

## Prototypes and classes

#Ans 34) Prototypes and property lookup

const permissions = { canEdit: true };
const user = Object.create(permissions);
user.name = "Yash";

console.log(user.canEdit);                      // true
console.log(Object.hasOwn(user, "canEdit"));     // false
console.log(Object.hasOwn(user, "name"));        // true
console.log(Object.getPrototypeOf(user) === permissions); // true

JavaScript checks the object itself first, then looks up the property along its prototype chain. The search stops at the first match or when it reaches null. Here, canEdit is inherited and name is an own property.

#Ans 35) Classes, constructors, and new

class Notification {
  constructor(message) {
    this.message = message;
  }
}

const notice = new Notification("Interview confirmed");
console.log(notice.message); // "Interview confirmed"

new creates an instance and runs the constructor with this set to that instance.

#Ans 36) Class inheritance

class Notification {
  constructor(message) {
    this.message = message;
  }

  format() {
    return this.message;
  }
}

class EmailNotification extends Notification {
  constructor(recipient, message) {
    super(message);
    this.recipient = recipient;
  }

  format() {
    return "To " + this.recipient + ": " + super.format();
  }
}

const notice = new EmailNotification("Yash", "Interview confirmed");
console.log(notice.format()); // "To Yash: Interview confirmed"

extends links the child class to its parent, so instances can use inherited methods through the prototype chain. In a derived constructor, call super() before using this. Inside the overridden format() method, super.format() calls the parent implementation with the current instance as its receiver.

#Ans 37) Encapsulation

Encapsulation controls access to internal state. For example, a class can store a balance in a private field such as #balance and let callers change it only through a deposit() method that checks the amount.

#Ans 38) Abstraction

Abstraction gives callers a simple way to perform an operation while keeping its implementation details behind it. For example, a login(email, password) function can handle the HTTP request and session response behind one call.

#Ans 39) Polymorphism

Polymorphism lets different objects respond to the same operation in their own way. A notify(channel, message) function can call channel.send(message) whether the channel is an email sender or a push notification sender.

## Asynchronous JavaScript

#Ans 40) Callbacks

A callback is a function passed to another function so it can be called at the appropriate time. A callback can run immediately or later.

function runCallback(callback) {
  console.log(callback());
}

runCallback(() => "Hello"); // "Hello"

#Ans 41) Callback hell

Callback hell happens when dependent asynchronous operations are nested several levels deep, making their order and error handling hard to follow. Extracting named functions can reduce nesting. If the operations return promises, return each promise from a flat .then() chain or await the operations in order.

#Ans 42) Promises

A Promise represents the eventual result of an operation. It starts pending and can settle as fulfilled with a value or rejected with a reason. Use then() to handle a fulfilled result and catch() to handle a rejection. Each then() call returns a new promise, so you can chain steps.

#Ans 43) async and await

An async function always returns a promise. Returning a value fulfills that promise with the value, and throwing rejects it. await suspends the rest of that function until the awaited result is ready. Other code can keep running. If the awaited promise rejects, await throws at that point, so you can handle it with try/catch.

#Ans 44) The browser event loop

The output is "start", "end", "promise", then "timer".

The browser runs the current script to completion, so the two synchronous logs come first. The promise handler is queued as a microtask. After the script's task ends and the call stack is empty, the browser processes queued microtasks before moving on to the next task. The timer callback runs in a later task, even with a delay of 0.

#Ans 45) Promise.all() and Promise.allSettled()

Use Promise.all() when every result is required. It fulfills with the results in input order when all inputs fulfill. Here it rejects with the "Notifications unavailable" error. That rejection does not cancel work already in progress.

Use Promise.allSettled() when partial results are useful. It waits for both inputs and fulfills with the following array in input order.

[
  { status: "fulfilled", value: "Yash" },
  { status: "rejected", reason: new Error("Notifications unavailable") },
]

#Ans 46) Waiting for asynchronous work in a loop

forEach() discards the promises returned by its callbacks. The await inside each callback pauses that callback, so the outer function can reach "Done" before those promises settle.

For sequential work, use for...of and await each request before starting the next one.

async function loadUsersInOrder(ids, loadUser) {
  for (const id of ids) {
    await loadUser(id);
  }
  console.log("Done");
}

For independent requests, start them together and await their combined result.

async function loadUsersTogether(ids, loadUser) {
  await Promise.all(ids.map((id) => loadUser(id)));
  console.log("Done");
}

#Ans 47) Fetching data with error handling

The endpoint returns a JSON object with a name property. fetch() rejects on network failures. It can fulfill on HTTP failures like 404 or 500, so check response.ok before reading the body. response.json() returns a promise that rejects if the body contains invalid JSON.

async function printUserName() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }
    const user = await response.json();
    console.log(user.name);
  } catch (error) {
    console.error("Could not load user:", error.message);
  }
}

printUserName();

## Browser JavaScript

#Ans 48) Debouncing

Debouncing waits for a pause in repeated calls. A search input can use it to wait until the user stops typing before sending a request.

function debounce(fn, delay) {
  let timer;

  return function debounced(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

Each call replaces the previous timer. When the timer runs, the arrow callback uses the wrapper call's this and forwards its arguments.

#Ans 49) Throttling

Throttling limits a function to at most one execution per interval. You could throttle a scroll handler so it records the current scroll position at most once every 100 milliseconds during continuous scrolling.

#Ans 50) Event delegation

Clicks bubble from the clicked element to its ancestors. With one listener on the list, the same handler can process clicks from buttons added later. When you click the text inside the span, event.target is the span and event.currentTarget is the list while its listener runs.

const list = document.querySelector("#applications");

list.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  const button = event.target.closest("button[data-application-id]");
  if (!button || !list.contains(button)) return;

  console.log(button.dataset.applicationId); // "101" for the button in the question
});

#Ans 51) Browser storage and cookies

- localStorage is scoped to the origin and normally survives browser restarts. Use it for a theme preference.
- sessionStorage is scoped to the origin and tab session. It survives a reload in that tab and is normally cleared when the tab closes. Use it for a draft that only belongs to the current tab.
- Cookies can last for a session or have an expiration time. The browser can send them automatically with matching HTTP requests. A server can use a cookie to receive a session ID on subsequent requests.

The browser does not automatically send localStorage or sessionStorage values with HTTP requests.

#Ans 52) Handling a form submission

Listen for submit on the form so the handler works for the submit button and keyboard submission. preventDefault() stops the browser's normal form submission. trim() lets you reject input that contains only spaces. Assign the title to textContent so it is displayed as text.

const form = document.querySelector("#application-form");
const message = document.querySelector("#form-message");
const list = document.querySelector("#applications");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = String(new FormData(form).get("title") ?? "").trim();

  if (!title) {
    message.textContent = "Enter an application title.";
    return;
  }

  const item = document.createElement("li");
  item.textContent = title;
  list.append(item);
  message.textContent = "";
  form.reset();
});

## Modules and frontend tooling

#Ans 53) ES modules and CommonJS

ES modules use export and import. In Node.js, the .mjs extension identifies an ES module. A package with "type": "module" also treats its .js files as ES modules.

--math.mjs
export function add(a, b) {
  return a + b;
}

--main.mjs
import { add } from "./math.mjs";
console.log(add(2, 3)); // 5

CommonJS uses module.exports and require(). In Node.js, the .cjs extension identifies a CommonJS file.

--math.cjs
function add(a, b) {
  return a + b;
}
module.exports = { add };

--main.cjs
const { add } = require("./math.cjs");
console.log(add(2, 3)); // 5

#Ans 54) JSX

JSX is a syntax extension that lets you write HTML-like markup in JavaScript. A JSX transform converts the markup into JavaScript calls that the browser can execute. In React, those calls create React elements.

#Ans 55) Transpilers and bundlers

A transpiler converts source syntax into another form of source code. For example, a JSX transform turns JSX into JavaScript calls. A bundler follows imports and packages modules into files the browser can load.

#Ans 56) Vite and Node.js

Vite provides a development server with hot updates and a production build command. Node.js runs the tool on your machine during development and build. The generated frontend assets run in the browser.
*/
