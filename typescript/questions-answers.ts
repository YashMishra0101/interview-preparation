/*
# TypeScript Interview Questions and Answers

--Total: 18 Questions

## Type fundamentals

# 1) What does TypeScript add to JavaScript, and do TypeScript types check data at runtime?

Ans:

TypeScript checks types before code runs. It can catch mistakes such as passing a string to a function that expects a number. Type annotations, interfaces, and type aliases are removed when the code becomes JavaScript. Data from an API, a form, or a file still needs to be checked at runtime.

# 2) What is the difference between type inference and a type annotation?

Ans:

With inference, TypeScript works out a type from the code and its context. An annotation is a type you write explicitly. For example, TypeScript can infer a variable's type from its starting value. An annotation can make a function's inputs and return value clear to its callers.

```ts
let retryCount = 3; // TypeScript infers number.
// retryCount = "three"; // Type error

function double(amount: number): number {
  return amount * 2;
}
```

# 3) What is the difference between any and unknown? Which would you use for a value you have not validated?

Ans:

Both accept values of any type. With any, TypeScript allows operations such as property access without checking whether they make sense. With unknown, you must check the value before using it as a specific type. Use unknown for input you have yet to validate.

```ts
function formatInput(value: unknown): string {
  if (typeof value === "string") {
    return value.trim();
  }

  return "Expected a string";
}
```

# 4) When would you use an interface or a type alias?

Ans:

Both can describe the shape of an object. Interfaces can extend other object types, and compatible declarations with the same name in the same scope can merge. A type alias can describe an object or name another type, such as a union, primitive, or tuple.

```ts
interface Application {
  id: number;
  title: string;
}

interface SavedApplication extends Application {
  savedAt: Date;
}

type ApplicationStatus = "saved" | "applied";
```

# 5) What is the difference between an array type and a tuple type?

Ans:

An array type describes the type of its elements. A tuple also describes the expected positions and length of the values in the type. Use a tuple when each position has a specific meaning.

```ts
const labels: string[] = ["Frontend", "Backend"];
const applicationEntry: [number, string] = [101, "Frontend Developer"];

// const wrongOrder: [number, string] = ["Frontend Developer", 101]; // Type error
```

Both are JavaScript arrays at runtime.

# 6) How do union and intersection types differ?

Ans:

A union uses | and accepts a value that fits at least one of its member types. An intersection uses & and requires the value to satisfy all of its member types.

```ts
type ApplicationId = string | number;

type Identified = { id: number };
type Titled = { title: string };
type Application = Identified & Titled;

const id: ApplicationId = "job-101";
const application: Application = { id: 101, title: "Full-stack Developer" };
```

# 7) What is type narrowing? How would you use it to work with a string | number value?

Ans:

Narrowing is how TypeScript refines a value's type after checks in your code. Here, typeof tells TypeScript which branch can use string methods.

```ts
function formatId(id: string | number): string {
  if (typeof id === "string") {
    return id.trim();
  }

  return id.toString();
}
```

# 8) How would you restrict a status to a fixed set of values? How does a string literal union differ from a regular enum?

Ans:

A string literal union accepts the exact strings you list and adds no runtime value. A regular enum also gives you named members you can reference in JavaScript when TypeScript compiles it. A literal union works well when the API already sends plain status strings and you only need to check which values are allowed.

```ts
type ApplicationStatus = "saved" | "applied" | "rejected";
const currentStatus: ApplicationStatus = "saved";

enum Status {
  Saved = "saved",
  Applied = "applied",
  Rejected = "rejected",
}

const savedStatus = Status.Saved;
```

# 9) How do optional, nullable, and readonly properties differ?

Ans:

An optional property can be left out. With strictNullChecks enabled, TypeScript includes undefined in its type when you read it. A field typed as string | null can hold null, but the field is still required unless it is also marked optional. A readonly property cannot be reassigned through that type. readonly does not freeze the JavaScript object.

```ts
type Profile = {
  readonly id: number;
  nickname?: string;
  middleName: string | null;
};

const profile: Profile = { id: 1, middleName: null };
const label = profile.nickname ?? "Guest";

// profile.id = 2; // Type error
```

# 10) What is the difference between void and never as a function return type?

Ans:

A function with a void return type can finish normally. Its caller has no useful return value to use. A function returning never does not finish normally, for example because it always throws.

```ts
function logMessage(message: string): void {
  console.log(message);
}

function fail(message: string): never {
  throw new Error(message);
}
```

## Working with types

# 11) What are generics, and why would you use them instead of any?

Ans:

Generics let you reuse a function or type with different types while keeping track of how those types relate. For example, this function returns an element of the same type as the input array, or undefined when the array is empty.

```ts
function first<T>(items: T[]): T | undefined {
  return items[0];
}

const firstName = first(["Yash", "Ravi"]); // string | undefined
const firstScore = first([90, 75]);       // number | undefined
```

# 12) What does keyof do? How can you use it to make a safe object lookup?

Ans:

keyof gives you a type made from an object's keys. K extends keyof T restricts the key to one that exists on the object type. T[K] is the type of the value stored at that key.

```ts
function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}

const user = { id: 1, name: "Yash" };
const userName = getProperty(user, "name"); // string
const userId = getProperty(user, "id");     // number

// getProperty(user, "email"); // Type error
```

# 13) What are Partial, Pick, Omit, and Record used for?

Ans:

- Partial<T> makes the properties of T optional.
- Pick<T, K> keeps the selected properties.
- Omit<T, K> leaves out the selected properties.
- Record<K, V> describes an object with keys of type K and values of type V.

```ts
type User = { id: number; name: string; email: string };
type CreateUserInput = Omit<User, "id">;
type UpdateUserInput = Partial<CreateUserInput>;
type UserSummary = Pick<User, "id" | "name">;
type StatusCounts = Record<"saved" | "applied", number>;

const update: UpdateUserInput = { name: "Yash" };
const counts: StatusCounts = { saved: 3, applied: 2 };
```

These utilities describe types. For example, Omit does not remove a property from a JavaScript object you already have.

# 14) What is structural typing? Why can an existing object with extra fields be accepted where an object literal is rejected?

Ans:

TypeScript generally checks whether the required members have compatible types. The name of the type is not what makes two values compatible. When you pass an object literal directly, TypeScript can also check for unexpected fields to catch mistakes such as typos.

```ts
type NamedUser = { name: string };

function greet(user: NamedUser): string {
  return "Hello, " + user.name;
}

const profile = { name: "Yash", id: 1 };
greet(profile); // OK because profile has a string name.

// greet({ name: "Yash", id: 1 }); // Excess property error
```

## Practical TypeScript

# 15) Does a type assertion validate an API response? Show how to check unknown JSON before treating it as a User.

Ans:

An assertion such as data as User changes what TypeScript assumes about data. It does not check the value at runtime. A type guard can run actual checks and narrow the value if they pass.

```ts
type User = { id: number; name: string };

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "name" in value &&
    typeof value.name === "string"
  );
}

async function readUser(response: Response): Promise<User> {
  if (!response.ok) {
    throw new Error("HTTP " + response.status);
  }

  const data: unknown = await response.json();

  if (!isUser(data)) {
    throw new Error("Invalid user response");
  }

  return data;
}
```

# 16) What is a discriminated union? How would you use one for loading, success, and error states?

Ans:

Each member of a discriminated union has a shared field with a different literal value. Checking that field narrows the value to one member, so TypeScript knows which other fields are available.

```ts
type RequestState =
  | { status: "loading" }
  | { status: "success"; names: string[] }
  | { status: "error"; message: string };

function describeState(state: RequestState): string {
  switch (state.status) {
    case "loading":
      return "Loading users...";
    case "success":
      return state.names.join(", ");
    case "error":
      return state.message;
  }
}
```

# 17) How do you type React props, including an optional prop and a callback prop?

Ans:

Use an object type for the props and a function type for the callback. The parent supplies the function, and TypeScript checks its signature at call sites. Use this example in a .tsx file.

```tsx
type SaveButtonProps = {
  applicationId: number;
  disabled?: boolean;
  onSave: (id: number) => void;
};

function SaveButton({ applicationId, disabled = false, onSave }: SaveButtonProps) {
  return (
    <button type="button" disabled={disabled} onClick={() => onSave(applicationId)}>
      Save application
    </button>
  );
}
```

# 18) What does strict do in tsconfig.json? When would you use tsc --noEmit?

Ans:

strict enables a set of stricter checks. Those include noImplicitAny, which reports places where TypeScript would otherwise infer any implicitly, and strictNullChecks, which keeps null and undefined separate from other types.

Run tsc --noEmit when you want TypeScript to check the project without writing output files. This is useful when a separate build tool already handles code generation.
*/
