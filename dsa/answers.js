/*
# DSA Interview Answers

> The numbering matches questions.js. Run each example separately. The merge sort example uses the helper from answer 9.

--Total: 18 Questions

## Arrays

#Ans 1) Array sum

### Indexed loop

```js
const numbers = [10, 20, 30, 40, 50];

let total = 0;
for (let index = 0; index < numbers.length; index++) {
  total += numbers[index];
}

console.log(total); // 150
```

### for...of loop

```js
const numbers = [10, 20, 30, 40, 50];

let total = 0;
for (const number of numbers) {
  total += number;
}

console.log(total); // 150
```

### reduce()

```js
const numbers = [10, 20, 30, 40, 50];
const total = numbers.reduce((sum, number) => sum + number, 0);

console.log(total); // 150
```

All three approaches take O(n) time and O(1) extra space. They return zero for an empty array.

#Ans 2) Largest value

### Linear scan

Start with the first element so that the scan also works when every number is negative.

```js
const numbers = [10, 20, 78, 30, 85, 40, 50];

let largest = numbers[0];
for (let index = 1; index < numbers.length; index++) {
  if (numbers[index] > largest) {
    largest = numbers[index];
  }
}

console.log(largest); // 85
```

Time O(n). Extra space O(1).

### Math.max()

```js
const numbers = [10, 20, 78, 30, 85, 40, 50];
console.log(Math.max(...numbers)); // 85
```

Time O(n). Spreading passes n arguments and can hit the engine's argument limit on large arrays.

#Ans 3) Smallest value

### Linear scan

```js
const numbers = [10, 20, 78, 4, 30, 85, 40, 50];

let smallest = numbers[0];
for (let index = 1; index < numbers.length; index++) {
  if (numbers[index] < smallest) {
    smallest = numbers[index];
  }
}

console.log(smallest); // 4
```

Time O(n). Extra space O(1).

### Math.min()

```js
const numbers = [10, 20, 78, 4, 30, 85, 40, 50];
console.log(Math.min(...numbers)); // 4
```

Time O(n). Spreading passes n arguments, with the same limit as Math.max().

#Ans 4) Largest and second-largest distinct values

When a new largest value appears, move the previous largest value into second place. Ignore repeats of the largest value.

```js
function findTwoLargest(numbers) {
  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (const number of numbers) {
    if (number > largest) {
      secondLargest = largest;
      largest = number;
    } else if (number < largest && number > secondLargest) {
      secondLargest = number;
    }
  }

  return {
    largest,
    secondLargest: secondLargest === -Infinity ? null : secondLargest,
  };
}

console.log(findTwoLargest([10, 20, 78, 4, 30, 85, 40, 50, 80, 86, 99, 87, 89, 9, 98, 99]));
// { largest: 99, secondLargest: 98 }
console.log(findTwoLargest([50, 50, 50, 50]));
// { largest: 50, secondLargest: null }
console.log(findTwoLargest([99, 99, 99, 89, 87]));
// { largest: 99, secondLargest: 89 }
```

Time O(n). Extra space O(1).

#Ans 5) Reverse an array

### Built-in method

reverse() mutates the array. To preserve the input, copy it before reversing.

```js
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

console.log([...numbers].reverse()); // Reversed copy
console.log(numbers.reverse());      // Reversed in place
```

### Backward traversal

```js
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const reversed = [];

for (let index = numbers.length - 1; index >= 0; index--) {
  reversed.push(numbers[index]);
}

console.log(reversed);
```

### In-place swaps with two pointers

```js
const numbers = [0, 45, 98, 1, 33, 1, -7, 55];

let left = 0;
let right = numbers.length - 1;

while (left < right) {
  const value = numbers[left];
  numbers[left] = numbers[right];
  numbers[right] = value;
  left++;
  right--;
}

console.log(numbers); // [55, -7, 1, 33, 1, 98, 45, 0]
```

All approaches take O(n) time. The in-place swap uses O(1) extra space. Creating a reversed copy uses O(n) space for the result.

#Ans 6) Partition a binary array

### Pointers from both ends

Move the left pointer past a zero. If it finds a one, swap it with the element on the right and move the right pointer inward.

```js
const bits = [0, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0];

let left = 0;
let right = bits.length - 1;

while (left < right) {
  if (bits[left] === 0) {
    left++;
  } else {
    const value = bits[left];
    bits[left] = bits[right];
    bits[right] = value;
    right--;
  }
}

console.log(bits); // [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1]
```

### Partition boundary

Track the next position for a zero and swap each zero you find into that position.

```js
const bits = [0, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0];

let nextZero = 0;
for (let index = 0; index < bits.length; index++) {
  if (bits[index] === 0) {
    const value = bits[nextZero];
    bits[nextZero] = bits[index];
    bits[index] = value;
    nextZero++;
  }
}

console.log(bits); // [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1]
```

Both approaches take O(n) time and O(1) extra space.

## Strings

#Ans 7) Palindrome check

### Compare with the reversed string

```js
const text = "abcdef";
const reversed = text.split("").reverse().join("");

console.log(reversed === text); // false
```

Time O(n). Extra space O(n).

### Build the reversed string with a loop

```js
const text = "abcdef";
let reversed = "";

for (let index = text.length - 1; index >= 0; index--) {
  reversed += text[index];
}

console.log(reversed === text); // false
```

The loop visits n characters and builds a new string of length n.

### Compare from both ends

```js
function isPalindrome(text) {
  let left = 0;
  let right = text.length - 1;

  while (left < right) {
    if (text[left] !== text[right]) return false;
    left++;
    right--;
  }

  return true;
}

console.log(isPalindrome("abcdef")); // false
console.log(isPalindrome("level"));  // true
```

Time O(n). Extra space O(1).

#Ans 8) Character frequencies

Convert each character to lowercase before adding it to the frequency count.

```js
const text = "zZabcdedcjbAeeee";
const counts = {};

for (const character of text) {
  const key = character.toLowerCase();
  counts[key] = (counts[key] ?? 0) + 1;
}

console.log(counts); // { z: 2, a: 2, b: 2, c: 2, d: 2, e: 5, j: 1 }
```

Time O(n). The result takes O(k) space for k distinct characters.

## Sorting and searching

#Ans 9) Merge two sorted arrays

Compare the next unused value in each array, take the smaller one, and append any values left when the other array is exhausted.

```js
function mergeSortedArrays(first, second) {
  let left = 0;
  let right = 0;
  const merged = [];

  while (left < first.length && right < second.length) {
    if (first[left] <= second[right]) {
      merged.push(first[left]);
      left++;
    } else {
      merged.push(second[right]);
      right++;
    }
  }

  while (left < first.length) {
    merged.push(first[left]);
    left++;
  }

  while (right < second.length) {
    merged.push(second[right]);
    right++;
  }

  return merged;
}

const first = [3, 5, 8, 9, 89, 92];
const second = [1, 6, 34, 67, 90, 95, 102, 999];
console.log(mergeSortedArrays(first, second));
// [1, 3, 5, 6, 8, 9, 34, 67, 89, 90, 92, 95, 102, 999]
```

Time O(n + m), where n and m are the input lengths. The result takes O(n + m) space.

#Ans 10) Sorting algorithms

### Bubble sort

Swap adjacent values that are out of order. Each pass moves the largest remaining value to the end of the unsorted portion.

```js
function bubbleSort(numbers) {
  for (let pass = 0; pass < numbers.length - 1; pass++) {
    let swapped = false;

    for (let index = 0; index < numbers.length - 1 - pass; index++) {
      if (numbers[index] > numbers[index + 1]) {
        const value = numbers[index];
        numbers[index] = numbers[index + 1];
        numbers[index + 1] = value;
        swapped = true;
      }
    }

    if (!swapped) break;
  }

  return numbers;
}

console.log(bubbleSort([2, 78, 9, 23, 3, -5, 0, 95, 1, 54, 77, -88]));
```

Time O(n²) in the worst case or O(n) when already sorted. Extra space O(1).

### Selection sort

Find the smallest value in the unsorted part and move it to the next position.

```js
function selectionSort(numbers) {
  for (let index = 0; index < numbers.length - 1; index++) {
    let minimumIndex = index;

    for (let next = index + 1; next < numbers.length; next++) {
      if (numbers[next] < numbers[minimumIndex]) {
        minimumIndex = next;
      }
    }

    if (minimumIndex !== index) {
      const value = numbers[minimumIndex];
      numbers[minimumIndex] = numbers[index];
      numbers[index] = value;
    }
  }

  return numbers;
}

console.log(selectionSort([2, 78, 9, 23, 3, -5, 0, 95, 1, 54, 77, -88]));
```

Time O(n²). Extra space O(1).

### Insertion sort

Take each new value, shift larger values in the sorted prefix to the right, then insert the value in the gap.

```js
function insertionSort(numbers) {
  for (let index = 1; index < numbers.length; index++) {
    const current = numbers[index];
    let previous = index - 1;

    while (previous >= 0 && numbers[previous] > current) {
      numbers[previous + 1] = numbers[previous];
      previous--;
    }

    numbers[previous + 1] = current;
  }

  return numbers;
}

console.log(insertionSort([2, 78, 9, 23, 3, -5, 0, 95, 1, 54, 77, -88]));
```

Time O(n²) in the worst case or O(n) when already sorted. Extra space O(1).

### Merge sort

Split the input in half, sort each half recursively, and merge the sorted halves. This example uses mergeSortedArrays() from answer 9.

```js
function mergeSort(numbers) {
  if (numbers.length < 2) return numbers.slice();

  const middle = Math.floor(numbers.length / 2);
  const left = mergeSort(numbers.slice(0, middle));
  const right = mergeSort(numbers.slice(middle));

  return mergeSortedArrays(left, right);
}

console.log(mergeSort([2, 78, 9, 23, 3, -5, 0, 95, 1, 54, 77, -88]));
```

Time O(n log n). The sliced halves and merged arrays take O(n) peak extra space. The recursive call stack takes O(log n) space.

#Ans 11) Binary search

Compare the target with the middle value and discard the half that cannot contain it.

```js
function binarySearch(numbers, target) {
  let first = 0;
  let last = numbers.length - 1;

  while (first <= last) {
    const middle = first + Math.floor((last - first) / 2);

    if (numbers[middle] === target) return middle;

    if (numbers[middle] < target) {
      first = middle + 1;
    } else {
      last = middle - 1;
    }
  }

  return -1;
}

const numbers = [2, 5, 14, 25, 67, 89, 103, 117, 150];
console.log(binarySearch(numbers, 25)); // 3
console.log(binarySearch(numbers, 26)); // -1
```

Time O(log n). Extra space O(1).

#Ans 12) Two-pointer sum

Start at opposite ends of the sorted array. Move the left pointer right if the sum is too small, or move the right pointer left if the sum is too large.

```js
function findPair(numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];

    if (sum === target) return [numbers[left], numbers[right]];

    if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  return null;
}

console.log(findPair([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 13)); // [3, 10]
```

Time O(n). Extra space O(1).

## Recursion, Fibonacci, and memoization

#Ans 13) Recursion and the call stack

In the first snippet, `n--` evaluates to the original value of `n` before decrementing the current call's variable. Every recursive call receives `5`, so none reaches the base case. The stack fills until the engine throws a `RangeError`. Passing `n - 1` would move each call toward zero.

In the second snippet, `i++` increases the counter, so `i >= 0` stays true. The loop runs within one function call and does not add a stack frame per iteration. Use `i--` and `i > 0` to count down to 1.

#Ans 14) Print in ascending and descending order

Log before the recursive call for descending order. Log after the call returns for ascending order.

```js
function printDescending(n) {
  if (n === 0) return;

  console.log(n);
  printDescending(n - 1);
}

function printAscending(n) {
  if (n === 0) return;

  printAscending(n - 1);
  console.log(n);
}

printDescending(5); // 5 4 3 2 1
printAscending(5);  // 1 2 3 4 5
```

Each function takes O(n) time and O(n) space for the call stack.

#Ans 15) Sum the first n natural numbers

Add the current number to the sum for `n - 1`. The sum for zero terms is zero.

```js
function sumNaturalNumbers(n) {
  if (n === 0) return 0;

  return n + sumNaturalNumbers(n - 1);
}

console.log(sumNaturalNumbers(10)); // 55
```

Time O(n). The call stack takes O(n) space.

#Ans 16) Iterative Fibonacci variations

### Return the first n numbers

```js
function fibonacciSequence(n) {
  if (n === 0) return [];
  if (n === 1) return [0];

  const sequence = [0, 1];

  for (let index = 2; index < n; index++) {
    sequence.push(sequence[index - 2] + sequence[index - 1]);
  }

  return sequence;
}

console.log(fibonacciSequence(10)); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
```

Time O(n). The result takes O(n) space.

### Return the number at position n

```js
function fibonacciAtPosition(n) {
  if (n < 1) return null;
  if (n === 1) return 0;

  let previous = 0;
  let current = 1;

  for (let position = 3; position <= n; position++) {
    const next = previous + current;
    previous = current;
    current = next;
  }

  return current;
}

console.log(fibonacciAtPosition(10)); // 34
```

Time O(n). Extra space O(1).

### Find the first position of a value

```js
function fibonacciPosition(value) {
  if (value === 0) return 1;

  let previous = 0;
  let current = 1;
  let position = 2;

  while (current < value) {
    const next = previous + current;
    previous = current;
    current = next;
    position++;
  }

  return current === value ? position : "Not a Fibonacci number";
}

console.log(fibonacciPosition(34)); // 10
console.log(fibonacciPosition(1));  // 2
```

Time O(k), where k is the number of terms examined. Extra space O(1).

### Sum the first n numbers

```js
function sumFibonacciNumbers(n) {
  let previous = 0;
  let current = 1;
  let sum = 0;

  for (let index = 0; index < n; index++) {
    sum += previous;
    const next = previous + current;
    previous = current;
    current = next;
  }

  return sum;
}

console.log(sumFibonacciNumbers(10)); // 88
```

Time O(n). Extra space O(1).

#Ans 17) Recursive Fibonacci sequence

Generate the first `n - 1` numbers, then append the sum of the last two.

```js
function fibonacciSequence(n) {
  if (n === 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const sequence = fibonacciSequence(n - 1);
  const lastIndex = sequence.length - 1;
  sequence.push(sequence[lastIndex - 1] + sequence[lastIndex]);

  return sequence;
}

console.log(fibonacciSequence(10)); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
```

Time O(n). The call stack and returned array each take O(n) space.

#Ans 18) Memoization

Memoization caches the result of a function call so later calls with the same inputs can reuse it. It helps when a function repeats expensive work for the same inputs, such as solving overlapping subproblems in a recursive Fibonacci calculation. The cache trades extra memory for fewer repeated calculations.
*/
