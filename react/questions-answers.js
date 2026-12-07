/*
# React Interview Questions and Answers

--Total: 27 Questions

# 1) What is a component in React?

A component is a function that returns JSX and is used to build the UI in React. Reusability is one of the main advantages of components (but a component doesn't necessarily have to be reusable. Even a page can be a component)

# 2) What is a fragment in React?

In React, a Fragment (<React.Fragment> or shorthand <> </>) lets us group multiple elements without adding an extra node to the DOM.
Normally, React components must return a single root element, so we wrap everything in a <div id="root"> --here-- </id>. But that adds unnecessary DOM nodes. Fragments solve this by grouping elements invisibly.
Fragments let us group elements without creating unnecessary DOM nodes. This keeps the DOM tree smaller, cleaner and better for performance in big apps.

Fragment का use हम तब करते हैं जब हमें कई JSX elements को एक साथ रखना हो, लेकिन DOM में कोई extra wrapper means We use a Fragment when we want to group multiple JSX elements without adding an extra DOM node.

In production, neither is universally preferred. It depends on whether you actually need a DOM element.  Use Fragment when you only need to group elements and don't need a wrapper element.  Use div when the wrapper has a purpose, for example, you need CSS styling, a class, layout, positioning, or a semantic/structural container.  

# 3) What is the difference between a pure component and an impure component?

--Pure Component
A pure component always renders the same output given the same props and state.
It doesn’t rely on external factors or introduce side effects.
--Impure Component
An impure component may produce different outputs for the same props and state.
This usually happens when it depends on random values, time, or external variables.

Example (Pure):
const Greeting = ({ name }) => {
  return <h2>Hello, {name}!</h2>;
};
👉 If I pass name="Yashu", it will always render Hello, Yashu!.

Example (Impure):
const RandomGreeting = ({ name }) => {
  const randomNum = Math.floor(Math.random() * 10);
  return <h2>Hello, {name}! Your number is {randomNum}</h2>;
};
👉 Even with name="Yashu", the number keeps changing, so the output is not predictable.


A pure component in React behaves like a pure function in JavaScript — it always returns the same output for the same input, which makes it predictable and easy to optimize. An impure component, on the other hand, can produce different outputs for the same input because it depends on external factors like random values or time

# 4) What is React's virtual DOM?

React uses a reconciliation algorithm, also called the diffing algorithm. When the UI changes, React creates a new virtual DOM tree and compares it with the previous virtual DOM one. It identifies the differences and updates only the necessary parts of the real DOM.

## State, effects, and data flow

# 5) What are props, and what is prop drilling?

Props are a way to pass data from a parent to a child in React. They allow us to share data between different components, pages, or parts of the application while maintaining a one-way data flow.

Prop drilling happens when we have to pass data through multiple intermediate components because we need to reach a child component that needs the data. The intermediate components don't need the data themselves, but we still have to pass it through them to reach the child. This creates unnecessary prop passing and can make the code harder to maintain.

# 6) What is the `useState` hook?

useState is a React Hook that returns an array with two elements: the current state value and a function used to update the state. We can also provide an initial state value when calling useState.

# 7) What is derived state in React?

Derived state is a value that is calculated from existing state or props, instead of being stored separately in the state. It allows you to avoid storing redundant information and keeps your components more predictable and easier to maintain.

---Why Use Derived State:

->Reduces chances of inconsistent state.
->Makes the component simpler and more maintainable.
->Optimizes React rendering, since you don’t update extra state unnecessarily.

If you need some value or want to calculate something, you don’t always need to create a new state. You can use existing states to derive the value you need. This approach helps keep your component simpler and more maintainable. It also avoids redundancy and reduces the chance of your states becoming inconsistent.

Note:
For a practical example of derived state, please visit the React section in your notes, where you can see the Derived State Example in action.

# 8) What is the `useRef` hook?

useRef is mainly designed to store a reference to DOM elements like input fields or buttons. We can access
the element using the .current property. Unlike state, changing a ref value does not trigger a re-render.
This makes useRef very useful when we want to manipulate the DOM or store mutable values without causing
the component to re-render.

# 9) What is the `useEffect` hook, and when should you use it?

useEffect is a React hook used to handle side effects, like data fetching or timers, after a component renders.

(A side effect is an operation that interacts with something outside the React rendering process)

examples : API request, Browser storage, Timer,  Direct DOM interaction, Subscriptions

# 10) Can we pass data from a child component to a parent component?

Yes, but not directly. The parent can pass a callback function to the child as a prop. The child can then call that function and pass the required data to the parent. The parent can receive that data and use it to update its state or perform an action.

This is a common way to handle child-to-parent communication in React.

# 11) What is the Context API in React?

Context API is a built-in React feature that allows us to share data between multiple components without passing props through every level of the component tree.

It is mainly used to avoid prop drilling for data that needs to be accessed by multiple or deeply nested components, such as user information, authentication, themes or application settings.

We create a context using `createContext()`, provide the value using a Context Provider, and access that value in a component using `useContext()`.

Short version if the interviewer wants a quick answer:

Context API is a React feature used to share data across multiple components without manually passing props through intermediate components, helping us avoid prop drilling.

## Routing

# 12) How do `Link`, `NavLink`, and `useNavigate` differ?

- Link renders a link to another route. NavLink also tells you whether its destination is active, which helps style navigation menus.
- useNavigate() returns a function for programmatic navigation. Call the Hook at the top level of a component, then use the returned function in a handler or an effect.

<Link to="/home">Home</Link>
<NavLink to="/about">About</NavLink>

const navigate = useNavigate();

function handleLogin() {
  navigate("/dashboard"); // Navigate after a successful login
}

// navigate(-1) moves back one entry in the browser history when available.

## JavaScript and tooling

# 13) What is the difference between named and default exports in JavaScript?

Default Export → Only one per file. Imported without curly braces.
Named Export → Can export multiple values. Imported with curly braces.

Example:

export default Greet;
export const Add = (a, b) => a + b;

// app.js
import Greet from "./Greet";  // default import
import { Add } from "./Add"; // named import

# 14) What is the optional chaining operator (`?.`) in JavaScript?

Optional chaining is a feature in JavaScript that allows you to safely access properties of an object or call functions without running into errors when a value in the chain is undefined or null. Normally, if you try to access a property of undefined or null, JavaScript throws an error and your app may crash. Optional chaining solves this problem by using the ?. operator. When you write object?.property, JavaScript first checks if object is defined. If it is, it returns the property value. If it is undefined or null, it simply returns undefined instead of throwing an error. This makes your code cleaner and safer, especially when working with data from APIs, where some properties might be missing or delayed.

--In simple language
Each optional step checks the value directly before it. For example, user.contact?.phone handles a missing contact when user exists. Use user?.contact?.phone if user might also be missing.

--Examples:
>1
const user = {
  name: "Yashu",
  address: {
    city: "Delhi"
  }
};

console.log(user.address.city);  // "Delhi"
console.log(user.contact?.phone); // ✅ undefined (safe)
console.log(user.contact.phone); // ❌ Error: Cannot read properties of undefined

>2
const data = undefined;
console.log(data?.map(item => item.name)); // Output: undefined, safe

# 15) What is a higher-order function in JavaScript?

A higher order function is a function that either takes another function as an argument or returns a function. So like map, filter, and reduce in JavaScript are classic examples.

# 16) What does the caret (`^`) mean in a package version?

When you see something like:

"react": "^19.0.1"

-> The caret (`^`) means:
  Install the latest minor and patch versions of that package, but don’t upgrade the major version.

Example:

`"^19.0.1"` means npm/yarn can install anything from:

  ```
19.0.1  →  19.x.x  (latest minor/patch)
  ```

but it will not automatically upgrade to version 20.0.0 (because major version changes may break compatibility).

--- Comparison with other symbols:
  `"~19.0.1"` → Only allow patch updates (like `19.0.2`, `19.0.3`) but not minor (`19.1.0`).
  `"19.0.1"` (no symbol) → Exactly that version, no auto-updates.
  `"*"` → Install absolutely any version (very risky).
  `"latest"` → Always pulls the newest available version.

--- So in short:
`^` keeps you safe from breaking changes (major updates) but still lets you get bug fixes and new features from minor/patch updates not from major updates.

# 17) What is the difference between the `react` and `react-swc` Vite templates?

The templates use different Vite plugins. With Vite 8, the react template uses @vitejs/plugin-react, which uses Oxc for JSX transformation and supports React Fast Refresh. The react-swc template uses @vitejs/plugin-react-swc, which uses SWC during development and supports SWC plugins.

The setup depends on the Vite and plugin versions. Check the project's vite.config file to see which plugin it uses.

Vite plugin reference
https://vite.dev/plugins/

For the roles of transpilers and bundlers, see javascript/questions.js #22).

## React interview practice

# 18) Why do React lists need keys? What can go wrong if you use the array index as a key for a list that can change order?

React uses keys to match each child with the same item across renders. If a row moves, a stable key lets its state move with it. With an index key, React can associate that state with the position, which may now show a different item.

Use an ID from the data. Keys must be unique among siblings and stable across renders. React uses key internally, so pass the ID separately if the child needs it as a prop.

```jsx
function ApplicationList({ applications }) {
  return (
    <ul>
      {applications.map((application) => (
        <li key={application.id}>{application.title}</li>
      ))}
    </ul>
  );
}
```

# 19) What is the difference between a controlled input and an uncontrolled input? Show a controlled search field.

For a controlled input, React state supplies the value and onChange updates it. For an uncontrolled input, the DOM tracks the current value. You can give it an initial value with defaultValue and read it on submit through FormData or through a ref.

```jsx
import { useState } from "react";

function SearchField() {
  const [query, setQuery] = useState("");

  return (
    <label>
      Search applications
      <input value={query} onChange={(event) => setQuery(event.target.value)} />
    </label>
  );
}
```

# 20) Starting at 0, what does this click handler log and what does the counter display after one click? Rewrite it so the counter increases by 2.

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
    setCount(count + 1);
    console.log(count);
  }

  return <button onClick={handleClick}>{count}</button>;
}
```

The handler logs 0 and the next render displays 1. Inside the same handler, count is the value from that render. Both calls ask React to set it to 1, and React processes the updates after the handler finishes.

Use functional updates when each update depends on the result of the previous one.

```js
setCount((previousCount) => previousCount + 1);
setCount((previousCount) => previousCount + 1);
```

# 21) How would you update the status of one application in a state array while preserving the other records?

Given a target id and a new status, use map() to create a new array. Create a new object for the matching item and keep the existing objects for the other items. In this example, setApplications is the setter from useState.

```js
function updateStatus(id, status) {
  setApplications((previousApplications) =>
    previousApplications.map((application) =>
      application.id === id ? { ...application, status } : application
    )
  );
}
```

The functional update reads the latest queued state. A shallow copy of the array would still share its item objects, so change the matching item by copying it as well.

# 22) How do the three forms of the useEffect dependency argument differ? Write an effect that starts a timer, restarts it when the delay changes, and stops it when the component is removed.

- Omitting the argument runs setup after every commit of the component.
- An empty array runs setup on mount. A remount starts a new setup.
- An array with dependencies runs setup on mount and after a commit where a dependency changed. Include the reactive values your effect uses.

React runs cleanup before the next setup and when the component unmounts. In Strict Mode, React can run an extra setup and cleanup cycle in development to check that the cleanup works.

```jsx
import { useEffect } from "react";

function Timer({ delay }) {
  useEffect(() => {
    const timer = setInterval(() => console.log("Tick"), delay);
    return () => clearInterval(timer);
  }, [delay]);

  return null;
}
```

# 23) What are the Rules of Hooks for useState and useEffect? Why can an early return break this component, and how would you fix it?

```jsx
import { useState } from "react";

function Details({ visible }) {
  if (!visible) return null;

  const [expanded, setExpanded] = useState(false);
  return (
    <button onClick={() => setExpanded(!expanded)}>
      {expanded ? "Hide details" : "Show details"}
    </button>
  );
}
```

Call these Hooks at the top level of a React function component or a custom Hook, before conditional returns. React relies on their call order to match each Hook with its state. Moving useState above the visibility check ensures the same call whether visible is true or false.

```jsx
import { useState } from "react";

function Details({ visible }) {
  const [expanded, setExpanded] = useState(false);

  if (!visible) return null;

  return (
    <button onClick={() => setExpanded((previous) => !previous)}>
      {expanded ? "Hide details" : "Show details"}
    </button>
  );
}
```

# 24) What is a custom Hook? Write useToggle() and explain what happens when two components call it.

A custom Hook is a reusable function that calls Hooks. Its name starts with use. Each call to useToggle() below gets its own boolean state, so toggling one component does not toggle the other.

```js
import { useState } from "react";

function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  function toggle() {
    setValue((previous) => !previous);
  }

  return [value, toggle];
}
```

# 25) Build a React component that loads users from /api/users and renders loading, error, empty, and success states. Assume the endpoint returns an array of users with id and name fields.

Start with the loading state. Check the HTTP status before reading the JSON body. Cleanup lets the component ignore an old response if the effect is torn down while the request is still running.

```jsx
import { useEffect, useState } from "react";

function UserList() {
  const [result, setResult] = useState({ status: "loading" });

  useEffect(() => {
    let ignore = false;

    async function loadUsers() {
      try {
        const response = await fetch("/api/users");
        if (!response.ok) throw new Error("HTTP " + response.status);

        const users = await response.json();
        if (!ignore) setResult({ status: "success", users });
      } catch (error) {
        const message = error instanceof Error ? error.message : "Could not load users.";
        if (!ignore) setResult({ status: "error", message });
      }
    }

    loadUsers();
    return () => {
      ignore = true;
    };
  }, []);

  if (result.status === "loading") return <p>Loading users...</p>;
  if (result.status === "error") return <p role="alert">{result.message}</p>;
  if (result.users.length === 0) return <p>No users found.</p>;

  return (
    <ul>
      {result.users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

# 26) What is the difference between props and state? If a search input and a results list are siblings, where should the search text live?

Props are inputs a parent passes down. State is a value the component owns and can update. Put the shared search text in the closest common parent so there is one current value. Pass it to the search input along with an update callback, and pass the filtered results to the list.

# 27) How do React.memo(), useMemo(), and useCallback() differ? Give a situation where each can help.

- React.memo() can let a component skip a parent-driven render when its props stay the same. For example, a results list can skip work when an unrelated parent state value changes. Its own state and the context it reads can still cause updates.
- useMemo() caches a calculation between renders while its dependencies stay the same. It can help when filtering a large list is expensive.
- useCallback() caches a function reference while its dependencies stay the same. That can help when passing a callback to a memoized child that would otherwise receive a new function on every render.

These tools are performance optimizations. The component should produce the right result with or without them.

*/
