/*
# DSA Interview Questions

> This section covers basic data structures and algorithms (DSA) as a supplement to the main interview prep material.
> Topics include arrays, strings, frequency counting, sorting, merging sorted arrays, binary search, two pointers, recursion, Fibonacci, and memoization.

--Total: 18 Questions

## Arrays

# 1) How do you calculate the sum of an array of integers?

const numbers = [10, 20, 30, 40, 50];

# 2) How do you find the largest value in a nonempty array of numbers?

const numbers = [10, 20, 78, 30, 85, 40, 50];

# 3) How do you find the smallest value in a nonempty array of numbers?

const numbers = [10, 20, 78, 4, 30, 85, 40, 50];

# 4) How do you find the largest and second-largest distinct values in a nonempty array of integers?

Return `null` for the second-largest value if the array contains only one distinct value.

const numbers = [10, 20, 78, 4, 30, 85, 40, 50, 80, 86, 99, 87, 89, 9, 98, 99];
const allEqual = [50, 50, 50, 50];
const repeatedMaximum = [99, 99, 99, 89, 87];

# 5) How do you reverse an array in place, and how do you create a reversed copy?

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const mixed = [0, 45, 98, 1, 33, 1, -7, 55];

# 6) How do you move all zeros to the left and all ones to the right in a binary array?

const bits = [0, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0];

## Strings

# 7) How do you check whether a string is a palindrome?

Assume ASCII input and compare characters exactly, including case.

const text = "abcdef";

# 8) How do you count how often each character appears in a string?

Assume ASCII input and count uppercase and lowercase forms of the same letter together.

const text = "zZabcdedcjbAeeee";

## Sorting and searching

# 9) How do you merge two arrays sorted in ascending order into a single sorted array?

const first = [3, 5, 8, 9, 89, 92];
const second = [1, 6, 34, 67, 90, 95, 102, 999];

# 10) How do you sort an array in ascending order using bubble sort, selection sort, insertion sort, or merge sort?

const numbers = [2, 78, 9, 23, 3, -5, 0, 95, 1, 54, 77, -88];

# 11) How do you use binary search to find a target in an array of distinct integers sorted in ascending order?

Return the zero-based index of the target if it is present. Otherwise, return `-1`.

const numbers = [2, 5, 14, 25, 67, 89, 103, 117, 150];
const target = 25;

# 12) How do you use two pointers to find two values in a sorted array that add up to a target?

Assume ascending order and use two different positions. Return any matching pair, or `null` if none exists.

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const target = 13;

## Recursion, Fibonacci, and memoization

# 13) Why does the first snippet overflow the call stack, while the second keeps looping?

Analyze these snippets without running them.

```js
function recursiveCountdown(n) {
  if (n === 0) return;
  console.log(n);
  recursiveCountdown(n--);
}

recursiveCountdown(5);
```

```js
function loopCountdown(n) {
  for (let i = n; i >= 0; i++) {
    console.log(i);
  }
}

loopCountdown(5);
```

# 14) How do you print the numbers from n down to 1 and from 1 up to n without using loops?

For `n = 5`, the outputs are `5 4 3 2 1` and `1 2 3 4 5`. Assume `n` is a nonnegative integer.

# 15) How do you calculate the sum of the first n natural numbers without using a loop?

For `n = 10`, return `55`. Assume `n` is a nonnegative integer.

# 16) How do you work with the Fibonacci sequence using iteration?

Use one-based positions, starting with `0, 1, 1, 2, ...`. Assume nonnegative integer inputs and that the requested results fit within JavaScript's safe integer range.

1. Return the first `n` Fibonacci numbers. For `n = 10`, return `[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]`.
2. Return the number at position `n`. For `n = 10`, return `34`. Return `null` if the position is less than 1.
3. Return the first position at which a value appears. For `34`, return `10`. If the value is absent, return `"Not a Fibonacci number"`.
4. Return the sum of the first `n` Fibonacci numbers. For `n = 10`, return `88`.

# 17) How do you generate the first n Fibonacci numbers using recursion?

For `n = 10`, return `[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]`. Assume `n` is a nonnegative integer and the generated values fit within JavaScript's safe integer range.

# 18) What is memoization, and when does it help?
*/
