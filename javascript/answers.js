/*
# JavaScript Interview Answers

# Note
> The numbering matches questions.js. Run each example separately, including any setup from the matching question.

--Total: 35 Questions

#Ans 1) Type coercion and equality

See concepts.js #20) for implicit coercion and explicit conversion.

"105" (string)
5 (number)
15 (number)
true (boolean)
false (boolean)

In this example, Number("10") explicitly converts the string before addition. == can coerce operands before comparing, so "5" == 5 is true. === compares without coercion, so "5" === 5 is false.

#Ans 2) Scope, hoisting, and the temporal dead zone

See concepts.js #1) for var, let, and const, #11) for hoisting, and #12) for the temporal dead zone.

The first log prints undefined. Inside the block, let count shadows the outer count throughout the block. The second log throws a ReferenceError because the inner count has yet to be initialized.

#Ans 3) for...in vs. for...of

See concepts.js #19), under for...in and for...of. for...in can also visit inherited keys. Object.entries() gives this example only the object’s own enumerable string-keyed entries.

const user = { name: "Yash", age: 23 };

for (const [key, value] of Object.entries(user)) {
  console.log(key, value);
}

#Ans 4) Destructuring, rest, and spread

const settings = { ...defaults, ...preferences };
const { theme, ...remainingSettings } = settings;

console.log(theme);             // "dark"
console.log(remainingSettings); // { language: "en", notifications: false }

See concepts.js #17) for destructuring, rest, and spread. The later spread takes precedence for shared keys.

#Ans 5) Array mutation

const middle = items.slice(1, 3);
console.log(middle); // ["draft", "review"]

const removed = items.splice(1, 2, "updated");
console.log(removed); // ["draft", "review"]
console.log(items);   // ["start", "updated", "end"]

See concepts.js #24) for slice() and splice(). map(), filter(), and concat() return new arrays. A callback passed to map() or filter() can still mutate objects it receives.

#Ans 6) Shallow and deep copies

const deep = structuredClone(user);
const shallow = { ...user };

shallow.address.city = "Pune";
deep.address.city = "Mumbai";

console.log(user.address.city);    // "Pune"
console.log(deep.address.city);    // "Mumbai"
console.log(deep.createdAt instanceof Date); // true

A shallow copy creates a new outer object that shares nested references with the original. structuredClone() copies supported nested values independently, including arrays, plain objects, Date, Map, and Set. It also handles circular references. An own enumerable function property causes a DataCloneError.

#Ans 7) Closures and lexical scope

See concepts.js #8) for lexical scope and #9) for closures. Each call to createCounter() creates a separate count binding.

function createCounter() {
  let count = 0;

  return function increment() {
    count += 1;
    return count;
  };
}

#Ans 8) this in regular and arrow functions

The output is true, undefined, true.

For a regular function, this depends on how it is called. Calling user.getReceiver() supplies user as the receiver. Calling the detached function as getReceiver() supplies undefined in strict mode. An arrow function captures this from its surrounding scope. The arrow returned by user.makeReader() keeps the this of that method call.

#Ans 9) call(), apply(), and bind()

call() invokes the function immediately with individual arguments. apply() also invokes it immediately and accepts the arguments as an array or other array-like object. bind() returns a new function with a fixed receiver and optionally prefilled arguments for a later call.

console.log(greet.call(user, "Hello"));     // "Hello, Yash"
console.log(greet.apply(user, ["Hello"]));  // "Hello, Yash"

const greetUser = greet.bind(user, "Hello");
console.log(greetUser());                  // "Hello, Yash"

#Ans 10) Prototypes and property lookup

const permissions = { canEdit: true };
const user = Object.create(permissions);
user.name = "Yash";

console.log(user.canEdit);                      // true
console.log(Object.hasOwn(user, "canEdit"));     // false
console.log(Object.hasOwn(user, "name"));        // true
console.log(Object.getPrototypeOf(user) === permissions); // true

JavaScript checks the object itself first, then looks up the property along its prototype chain. The search stops at the first match or when it reaches null. Here, canEdit is inherited and name is an own property.

#Ans 11) Classes and inheritance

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

new creates an instance. extends links the child class to its parent, so instances can use inherited methods through the prototype chain. In a derived constructor, call super() before using this. Inside the overridden format() method, super.format() calls the parent implementation with the current instance as its receiver.

#Ans 12) Callbacks, promises, and async/await

See concepts.js #4) for callbacks, #5) for callback hell, #6) for promises and chaining, and #7) for async/await and the return value of an async function.

function runCallback(callback) {
  return callback();
}

function greet() {
  return "Hello";
}

console.log(runCallback(greet)); // "Hello"

#Ans 13) Execution context, tasks, and microtasks

See concepts.js #14) for execution contexts and the call stack, and #15) for browser tasks and microtasks.

start
end
promise
await
timer

In this example, .then() queues its handler before await queues the continuation of run(). Both microtasks run before the timer callback.

#Ans 14) Loop bindings and asynchronous callbacks

The first loop logs 3, 3, 3. All callbacks close over the same var binding, and the loop has already assigned 3 by the time the callbacks run. The second loop logs 0, 1, 2 because a let declaration in the loop header creates a separate binding for each iteration.

Switch var to let, as in the second loop. If var must stay, capture its current value in a block-scoped constant for each callback.

for (var i = 0; i < 3; i++) {
  const index = i;
  setTimeout(() => console.log(index), 0);
}

#Ans 15) Fetching data with error handling

The endpoint returns a JSON object with a name property. fetch() rejects on network failures. It can fulfill on HTTP failures like 404 or 500, so check response.ok before reading the body. response.json() returns a promise that rejects if the body contains invalid JSON.

--Using a promise chain

fetch("https://jsonplaceholder.typicode.com/users/1")
  .then((response) => {
    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }
    return response.json();
  })
  .then((user) => console.log(user.name))
  .catch((error) => console.error("Could not load user:", error.message));

--Using async/await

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

#Ans 16) Debouncing and throttling

See concepts.js #25) for debounce vs. throttle, including search input and scroll examples.

function debounce(fn, delay) {
  let timer;

  return function debounced(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

Each call cancels the previous timer. The timer's arrow function captures this from the wrapper call, and apply() forwards that receiver and the latest arguments.

#Ans 17) Primitive values and shared object references

See concepts.js #16) for primitive and object assignments.

10 11
applied draft

snapshot keeps the original number. current and application initially refer to the same object, so assigning current.status changes the object visible through application. Reassigning current then makes it refer to a different object.

#Ans 18) Parameter destructuring and rest parameters

See concepts.js #17) for destructuring and rest parameters.

function formatUser({ name, age, email = "N/A" }) {
  return [name, age, email].join(",");
}

function multiply(multiplier, ...numbers) {
  return numbers.reduce((sum, number) => sum + multiplier * number, 0);
}

console.log(formatUser({ name: "Alice", age: 25 })); // "Alice,25,N/A"
console.log(multiply(2, 3, 4, 5));                  // 24

#Ans 19) Assignment to an undeclared name

If the name has no existing binding, an assignment such as total = 10 can create a property on the global object in a non-strict script. In strict mode, the assignment throws a ReferenceError. ES modules run in strict mode automatically.

#Ans 20) Encapsulation, abstraction, and polymorphism

- Encapsulation controls access to internal state. For example, a class can hold data in a private field and expose methods that validate changes.
- Abstraction exposes an operation through a simple interface. For example, a login method handles the login process behind a single public method call.
- Polymorphism lets different implementations respond to the same operation. For example, email and push notification classes can provide different implementations of send().

#Ans 21) JSX

JSX is a syntax extension that lets you write HTML-like markup in JavaScript. A JSX transform converts the markup into JavaScript calls that the browser can execute. In React, those calls create React elements.

#Ans 22) Frontend build tooling

A transpiler turns source syntax into another form of source code. Babel and SWC can transform JSX or rewrite newer JavaScript syntax for older targets. A bundler follows imports and packages modules into files the browser can load.

Vite provides a development server with hot updates and a production build command. Node.js runs tools such as Vite during development.

#Ans 23) map(), filter(), and reduce()

See concepts.js #23) for map(), filter(), and reduce(). In this exercise, filter() selects the paid orders, map() extracts their IDs, and reduce() adds their amounts. The initial value of 0 makes the total zero when no orders are paid.

const paidOrders = orders.filter((order) => order.paid);
const paidIds = paidOrders.map((order) => order.id);
const paidTotal = paidOrders.reduce((total, order) => total + order.amount, 0);

console.log(paidIds);   // [101, 103]
console.log(paidTotal); // 100

#Ans 24) Set and Map

A Set stores unique values and iterates in insertion order. A Map stores key-value pairs and lets you look up a value by its key.

const uniqueIds = [...new Set(selectedIds)];
const usersById = new Map(users.map((user) => [user.id, user]));

console.log(uniqueIds);         // [101, 102, 103]
console.log(usersById.get(102)); // { id: 102, name: "Ravi" }

#Ans 25) undefined, null, and NaN

See concepts.js #13) for undefined, null, and NaN. The output is undefined, null, NaN, false, true.

Number.isNaN() checks whether the value is already NaN without converting it. The string "fast" fails that check. Converting it with Number() produces NaN, which passes the check.

#Ans 26) Function declarations and expressions

See concepts.js #11) for function hoisting and #12) for the temporal dead zone.

Snippet A logs "Hello". Snippet B throws a ReferenceError because the const binding has yet to be initialized. With var, the binding holds undefined before assignment, so calling it throws a TypeError.

#Ans 27) Promise.all() and Promise.allSettled()

Use Promise.all() when every result is required. It fulfills with the results in input order when all inputs fulfill. Here it rejects with the "Notifications unavailable" error. That rejection does not cancel work already in progress.

Use Promise.allSettled() when partial results are useful. It waits for both inputs and fulfills with the following array in input order.

[
  { status: "fulfilled", value: "Yash" },
  { status: "rejected", reason: new Error("Notifications unavailable") },
]

#Ans 28) Waiting for asynchronous work in a loop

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

#Ans 29) Event delegation

Clicks bubble from the clicked element to its ancestors. With one listener on the list, the same handler can process clicks from buttons added later. When you click the text inside the span, event.target is the span and event.currentTarget is the list while its listener runs.

const list = document.querySelector("#applications");

list.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  const button = event.target.closest("button[data-application-id]");
  if (!button || !list.contains(button)) return;

  console.log(button.dataset.applicationId); // "101" for the button in the question
});

#Ans 30) Browser storage and cookies

- localStorage is scoped to the origin and normally survives browser restarts. Use it for a theme preference.
- sessionStorage is scoped to the origin and tab session. It survives a reload in that tab and is normally cleared when the tab closes. Use it for a draft that only belongs to the current tab.
- Cookies can last for a session or have an expiration time. The browser can send them automatically with matching HTTP requests. A server can use a cookie to receive a session ID on subsequent requests.

The browser does not automatically send localStorage or sessionStorage values with HTTP requests.

#Ans 31) Optional chaining and default values

0
10
10

?. returns undefined when the value on its left is null or undefined. ?? uses its fallback only for null or undefined, so it keeps a valid count of 0. || uses its fallback for any falsy value, including 0 and an empty string.

#Ans 32) ES modules and CommonJS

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

#Ans 33) find(), some(), and every()

find() returns the first element that matches the condition, or undefined if none matches. some() checks whether at least one element matches. every() checks whether all elements match.

const inProgress = applications.find((item) => item.status === "in-progress");
const hasRejected = applications.some((item) => item.status === "rejected");
const allSaved = applications.every((item) => item.status === "saved");

console.log(inProgress);  // { id: 102, status: "in-progress" }
console.log(hasRejected); // true
console.log(allSaved);    // false

#Ans 34) Flattening a nested array

flat() returns a new array. The default depth is 1. Pass Infinity to flatten every level.

console.log(values.flat());         // [1, 2, [3, 4], 5]
console.log(values.flat(Infinity)); // [1, 2, 3, 4, 5]

To flatten the example by one level yourself, append each immediate child of a nested array directly to the result.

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

#Ans 35) Handling a form submission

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

*/
