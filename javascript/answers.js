/*
# JavaScript Interview Answers

# Note
> The numbering matches questions.js. Run each example separately, including any setup from the matching question.

--Total: 26 Questions

#Ans 1) Type coercion and equality

See concepts.js #20) for how + and other arithmetic operators coerce operands.

"105" (string)
5 (number)
true (boolean)
false (boolean)

== can coerce operands before comparing, so "5" == 5 is true. === compares without coercion, so the different types make "5" === 5 false.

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

#Ans 13) Event loop, tasks, and microtasks

start
end
promise
await
timer

See concepts.js #15) for the call stack, tasks, and microtasks. In this example, .then() queues its handler before await queues the continuation of run(), so promise is logged before await. Both run before the timer.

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

#Ans 17) Type coercion vs. explicit conversion

See concepts.js #20) for automatic coercion and explicit conversion.

[] == false is true. The boolean becomes 0. The empty array converts to the empty string, which becomes 0 in the comparison. [] === false is false because strict equality compares without coercion.

#Ans 18) Global execution context

See concepts.js #14) for the global and function execution contexts and how the call stack pushes and pops function calls.

#Ans 19) A closure and a copied primitive value

See concepts.js #9) for closures and #16) for assigning primitive values.

Center ref 10
See count 11
See count 12
SeeTwo count 12
SeeTwo ref 10

Both functions close over count. The assignment to ref captures the number 10 at that moment, so incrementing count has no effect on ref.

#Ans 20) Passing and invoking a callback

See concepts.js #4) for the callback definition.

function runCallback(callback) {
  return callback();
}

function greet() {
  return "Hello";
}

console.log(runCallback(greet)); // "Hello"

#Ans 21) Parameter destructuring and rest parameters

See concepts.js #17) for destructuring and rest parameters.

function formatUser({ name, age, email = "N/A" }) {
  return [name, age, email].join(",");
}

function multiply(multiplier, ...numbers) {
  return numbers.reduce((sum, number) => sum + multiplier * number, 0);
}

console.log(formatUser({ name: "Alice", age: 25 })); // "Alice,25,N/A"
console.log(multiply(2, 3, 4, 5));                  // 24

#Ans 22) Assignment to an undeclared name

If the name has no existing binding, an assignment such as total = 10 can create a property on the global object in a non-strict script. In strict mode, the assignment throws a ReferenceError. ES modules run in strict mode automatically.

#Ans 23) Encapsulation, abstraction, and polymorphism

- Encapsulation controls access to internal state. For example, a class can hold data in a private field and expose methods that validate changes.
- Abstraction exposes an operation through a simple interface. For example, a login method handles the login process behind a single public method call.
- Polymorphism lets different implementations respond to the same operation. For example, email and push notification classes can provide different implementations of send().

#Ans 24) JavaScript engines, rendering engines, and JIT compilation

A JavaScript engine such as V8 executes JavaScript. A rendering engine such as Blink lays out and renders web content. JIT compilation happens while a program runs. An engine can compile frequently executed JavaScript into optimized machine code.

#Ans 25) JSX

JSX is a syntax extension that lets you write HTML-like markup in JavaScript. A JSX transform converts the markup into JavaScript calls that the browser can execute. In React, those calls create React elements.

#Ans 26) Frontend build tooling

Babel and SWC can transform JavaScript syntax and JSX into code supported by the target environment. A bundler resolves module dependencies and packages them into browser-ready files or chunks. Vite provides a development server with hot updates and a production build command. Node.js runs tools such as Vite and package managers during development. The browser executes the resulting client-side JavaScript.

// See dsa/questions.js and dsa/answers.js for algorithm practice.
*/
