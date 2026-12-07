/*
# DSA Interview Answers

> The numbering matches questions.js. Run each code example separately.

--Total: 15 Questions

## Arrays

#Ans 1) Array sum

Use a running total. Start at zero so the empty-array case works without a separate check.

```js
function sum(numbers) {
  let total = 0;

  for (const number of numbers) {
    total += number;
  }

  return total;
}

console.log(sum([10, 20, 30, 40, 50])); // 150
console.log(sum([])); // 0
```

Time O(n). Extra space O(1).

#Ans 2) Largest and second-largest distinct values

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

#Ans 3) Reverse an array

`reverse()` mutates the array. Copy the array before calling it if the original order needs to be preserved.

```js
const numbers = [0, 45, 98, 1, 33, 1, -7, 55];

const reversedCopy = [...numbers].reverse();
console.log(reversedCopy); // [55, -7, 1, 33, 1, 98, 45, 0]
console.log(numbers); // [0, 45, 98, 1, 33, 1, -7, 55]
```

If asked to reverse the array in place without a built-in method, swap values from opposite ends and move both pointers inward.

```js
function reverseInPlace(numbers) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const value = numbers[left];
    numbers[left] = numbers[right];
    numbers[right] = value;
    left++;
    right--;
  }

  return numbers;
}

console.log(reverseInPlace([0, 45, 98, 1, 33, 1, -7, 55])); // [55, -7, 1, 33, 1, 98, 45, 0]
```

Both approaches take O(n) time. Swapping in place uses O(1) extra space. The copy uses O(n) space.

#Ans 4) Remove duplicate records by ID

Use a `Set` to track IDs. Add a record to the result only the first time you see its ID.

```js
function uniqueById(records) {
  const seen = new Set();
  const unique = [];

  for (const record of records) {
    if (seen.has(record.id)) continue;

    seen.add(record.id);
    unique.push(record);
  }

  return unique;
}

const users = [
  { id: 1, name: "Yash" },
  { id: 2, name: "Ravi" },
  { id: 1, name: "Duplicate" },
];

console.log(uniqueById(users)); // [{ id: 1, name: "Yash" }, { id: 2, name: "Ravi" }]
```

With constant-time average `Set` operations, this takes O(n) time. The set and the result each use O(k) space for k unique IDs.

## Strings

#Ans 5) Palindrome check

Compare characters from opposite ends and stop as soon as they differ.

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

#Ans 6) Character frequencies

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

## Working with records

#Ans 7) Group records by status

Use a `Map` from each status to its group. Add each application to the end of its group as you read it.

```js
function groupByStatus(applications) {
  const groups = new Map();

  for (const application of applications) {
    if (!groups.has(application.status)) {
      groups.set(application.status, []);
    }

    groups.get(application.status).push(application);
  }

  return groups;
}

const applications = [
  { id: 1, status: "saved" },
  { id: 2, status: "applied" },
  { id: 3, status: "saved" },
];

const groups = groupByStatus(applications);
console.log(groups.get("saved").map(application => application.id)); // [1, 3]
console.log(groups.get("applied").map(application => application.id)); // [2]
```

With constant-time average `Map` operations, this takes O(n) time. The returned groups take O(n) space.

#Ans 8) Sort records by two properties

Copy the array first because `sort()` changes the array it is called on. Compare priorities in descending order. When the priorities match, use `localeCompare()` to compare the titles.

```js
function sortJobs(jobs) {
  return jobs.slice().sort((first, second) => {
    const priorityDifference = second.priority - first.priority;
    if (priorityDifference !== 0) return priorityDifference;

    return first.title.localeCompare(second.title);
  });
}

const jobs = [
  { title: "React Developer", priority: 2 },
  { title: "Backend Developer", priority: 3 },
  { title: "Frontend Developer", priority: 2 },
];

console.log(sortJobs(jobs).map(job => job.title));
// ["Backend Developer", "Frontend Developer", "React Developer"]
```

The copy takes O(n) time and space. The sorting cost depends on the JavaScript engine and the work the comparator does.

## Merging and searching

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

#Ans 10) Binary search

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

#Ans 11) Two Sum

### Unsorted array

Use a `Map` to remember each value you have seen and its index. At each position, look for the value that would complete the sum. Check before storing the current value so the same position cannot be used twice.

```js
function twoSum(numbers, target) {
  const seen = new Map();

  for (let index = 0; index < numbers.length; index++) {
    const needed = target - numbers[index];

    if (seen.has(needed)) {
      return [seen.get(needed), index];
    }

    seen.set(numbers[index], index);
  }

  return null;
}

console.log(twoSum([8, 2, 11, 7], 9)); // [1, 3]
console.log(twoSum([3, 3], 6)); // [0, 1]
console.log(twoSum([3], 6)); // null
```

With constant-time average `Map` operations, this takes O(n) time and O(n) extra space.

### Sorted array

Start with one pointer at each end of the array. If the sum is too small, the left value cannot reach the target with any remaining partner, so move the left pointer right. If the sum is too large, move the right pointer left for the same reason.

```js
function twoSumSorted(numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];

    if (sum === target) return [left, right];

    if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  return null;
}

console.log(twoSumSorted([2, 4, 8, 11], 12)); // [1, 2]
console.log(twoSumSorted([3, 3], 6)); // [0, 1]
console.log(twoSumSorted([2, 4, 8], 9)); // null
```

Time O(n). Extra space O(1).

## Stacks

#Ans 12) Balanced brackets

Use an array as a stack. When you see an opening bracket, push its expected closing bracket. For each closing bracket, pop and check the most recent expectation. The stack must be empty at the end.

```js
function hasBalancedBrackets(text) {
  const closingFor = { "(": ")", "[": "]", "{": "}" };
  const expected = [];

  for (const bracket of text) {
    if (Object.hasOwn(closingFor, bracket)) {
      expected.push(closingFor[bracket]);
    } else if (expected.pop() !== bracket) {
      return false;
    }
  }

  return expected.length === 0;
}

console.log(hasBalancedBrackets("([]{})")); // true
console.log(hasBalancedBrackets("([)]")); // false
console.log(hasBalancedBrackets("(")); // false
```

Time O(n). The stack uses O(n) extra space in the worst case.

## Iteration

#Ans 13) Generate Fibonacci numbers with a loop

Start with the first two numbers when the output needs them. Every later term is the sum of the two before it.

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

## Additional interview problems

#Ans 14) Valid anagram

Strings with different lengths cannot be anagrams. Count each letter in the first string, then subtract one for each occurrence in the second. If a letter has no remaining count, the strings cannot match. Since the lengths are equal, finishing the second string means every count has been used.

```js
function areAnagrams(first, second) {
  if (first.length !== second.length) return false;

  const counts = new Map();

  for (const letter of first) {
    counts.set(letter, (counts.get(letter) ?? 0) + 1);
  }

  for (const letter of second) {
    const remaining = counts.get(letter) ?? 0;
    if (remaining === 0) return false;

    counts.set(letter, remaining - 1);
  }

  return true;
}

console.log(areAnagrams("listen", "silent")); // true
console.log(areAnagrams("aab", "abb")); // false
```

With constant-time average `Map` operations, this takes O(n) time. The map uses O(k) extra space for k distinct letters, at most 26 here.

#Ans 15) Maximum subarray sum

At each element, choose between extending the previous subarray and starting a new one. Track the best sum seen so far. Start both sums at the first element so an array of only negative numbers returns its largest element. This is Kadane's algorithm.

```js
function maxSubarraySum(numbers) {
  let currentSum = numbers[0];
  let bestSum = currentSum;

  for (let index = 1; index < numbers.length; index++) {
    const number = numbers[index];
    currentSum = Math.max(number, currentSum + number);
    bestSum = Math.max(bestSum, currentSum);
  }

  return bestSum;
}

console.log(maxSubarraySum([3, -4, 2, 5, -2, 1, -6])); // 7
console.log(maxSubarraySum([-8, -3, -5])); // -3
```

Time O(n). Extra space O(1).

*/
