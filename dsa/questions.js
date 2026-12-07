/*
# DSA Interview Questions

> This section covers basic data structures and algorithms that can come up in frontend and full-stack interviews. It supplements the main preparation for project discussions and development skills.
> The questions cover arrays, strings, JavaScript collections, sorting, searching, stacks, and basic iteration.

--Total: 15 Questions

## Arrays

# 1) How do you calculate the sum of an array of integers?

Return zero for an empty array.

const numbers = [10, 20, 30, 40, 50];

# 2) How do you find the largest and second-largest distinct values in a nonempty array of integers?

Return `null` for the second-largest value if the array contains only one distinct value.

const numbers = [10, 20, 78, 4, 30, 85, 40, 50, 80, 86, 99, 87, 89, 9, 98, 99];
const allEqual = [50, 50, 50, 50];
const repeatedMaximum = [99, 99, 99, 89, 87];

# 3) How do you reverse an array in place, and how do you create a reversed copy?

const numbers = [0, 45, 98, 1, 33, 1, -7, 55];

# 4) How do you remove duplicate records by ID while preserving the original order?

Keep the first record for each ID. Return a new array.

const users = [
  { id: 1, name: "Yash" },
  { id: 2, name: "Ravi" },
  { id: 1, name: "Duplicate" },
];

## Strings

# 5) How do you check whether a string is a palindrome?

Assume ASCII input and compare characters exactly, including case.

const text = "level";

# 6) How do you count how often each character appears in a string?

Assume ASCII input and count uppercase and lowercase forms of the same letter together.

const text = "zZabcdedcjbAeeee";

## Working with records

# 7) How do you group records by a property?

Group applications by status. Return a `Map` with each status as a key and an array of matching applications as its value. Keep the original order within each group.

const applications = [
  { id: 1, status: "saved" },
  { id: 2, status: "applied" },
  { id: 3, status: "saved" },
];

# 8) How do you sort objects by two properties without changing the original array?

Sort jobs by priority from highest to lowest. If two jobs have the same priority, sort them alphabetically by title.

const jobs = [
  { title: "React Developer", priority: 2 },
  { title: "Backend Developer", priority: 3 },
  { title: "Frontend Developer", priority: 2 },
];

## Merging and searching

# 9) How do you merge two arrays sorted in ascending order into a single sorted array?

Keep duplicate values and leave both inputs unchanged.

const first = [3, 5, 8, 9, 89, 92];
const second = [1, 6, 34, 67, 90, 95, 102, 999];

# 10) How do you use binary search to find a target in an array of distinct integers sorted in ascending order?

Return the zero-based index of the target if it is present. Otherwise, return `-1`.

const numbers = [2, 5, 14, 25, 67, 89, 103, 117, 150];
const target = 25;

# 11) How do you find two numbers in an unsorted array that add up to a target?

Return the indices of any matching pair, or `null` if no pair exists. Use two different positions. How would your approach change if the input were already sorted?

const numbers = [8, 2, 11, 7];
const target = 9;

## Stacks

# 12) How do you check whether brackets are balanced and correctly nested?

The input contains only `()[]{}`. Return `true` for an empty string, and check that every closing bracket matches the most recent unmatched opening bracket.

const valid = "([]{})";
const invalid = "([)]";

## Iteration

# 13) How do you generate the first n Fibonacci numbers using a loop?

Start with `0, 1, 1, 2, ...`. For `n = 0`, return an empty array. For `n = 10`, return `[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]`. Assume `n` is a nonnegative integer and the results fit within JavaScript's safe integer range.

## Additional interview problems

# 14) How do you check whether two strings are anagrams?

Return `true` if the strings contain the same letters with the same counts. Assume lowercase English letters. Two empty strings are anagrams.

const first = "listen";
const second = "silent";

# 15) How do you find the maximum sum of a contiguous subarray?

The input is a nonempty array of integers. Return the largest sum you can get from one or more consecutive elements. For the example below, the answer is `7` from `[2, 5]`.

const numbers = [3, -4, 2, 5, -2, 1, -6];
*/
