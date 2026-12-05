/*
# DSA Basic Notes

## Sorting in JavaScript

Sorting puts values in a defined order, such as ascending numerical order or shortest word first.

### Default sort order

`Array.prototype.sort()` compares values as strings by default, using UTF-16 code unit order. For example, `[100, 2, 50].sort()` returns `[100, 2, 50]` because `"100"` comes before `"2"`. The original values remain numbers.

For basic Latin letters, uppercase letters sort before lowercase letters under the default comparison. Locale-aware alphabetical ordering can use a comparator such as `(a, b) => a.localeCompare(b)`.

### Comparator functions and mutation

A comparator returns a negative value to put `a` before `b`, a positive value to put `b` before `a`, or zero to treat them as equal for sorting.

`sort()` mutates the array and returns the same array. To preserve the input, make a shallow copy before sorting.

```js
const numbers = [18, 6, 4, 1, 0];
const ascending = numbers.slice().sort((a, b) => a - b);
const descending = numbers.slice().sort((a, b) => b - a);

const words = ["apple", "bat", "banana"];
const shortestFirst = words.slice().sort((a, b) => a.length - b.length);
```

## Recursion and backtracking

A recursive function calls itself on a smaller subproblem. A base case stops the calls. Each recursive step must move toward that base case.

Backtracking explores choices one at a time. When a choice cannot lead to a solution, the algorithm undoes it and tries another. Recursion is one way to implement backtracking.
*/
