
# DSA - Time and Space Complexity

# 01. O(n) - Linear Time Complexity

## 1. Definition

- O(n) is called Linear Time Complexity.
- It describes an algorithm whose number of operations grows proportionally to the input size.
- If the input size increases, the amount of work also increases.

### Example

    function printNumbers(n) {
      for (let i = 0; i < n; i++) {
        console.log(i);
      }
    }

### Explanation

- If n = 5, the loop runs 5 times.
- If n = 10, the loop runs 10 times.
- If n = 100, the loop runs 100 times.

The loop executes n times.

**Time Complexity: O(n)**

---------------------------------------------------------------------------------------------------------------------------------

## 2. Identifying O(n)

### 2.1 Single Loop

A loop that runs n times generally has O(n) time complexity.

    function example(n) {
      for (let i = 0; i < n; i++) {
        console.log(i);
      }
    }

**Explanation:**
- One loop.
- Executes n times.
- Each iteration performs a constant amount of work.

**Time: O(n)**

### 2.2 Array Traversal

Traversing an array means visiting each element one by one.

    function printArray(arr) {
      for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);
      }
    }

**Explanation:**
- The loop starts at index 0.
- It visits every array element.
- If the array contains n elements, the loop runs n times.

**Time: O(n)**

### 2.3 Two Sequential Loops

Two separate loops running n times are still O(n).

    function example(n) {
      for (let i = 0; i < n; i++) {
        console.log(i);
      }

      for (let j = 0; j < n; j++) {
        console.log(j);
      }
    }

**Explanation:**
- First loop executes n times.
- Second loop executes n times.
- Total operations = n + n = 2n.
- Constants are ignored in Big O notation.

O(2n) = O(n)

**Time: O(n)**

---------------------------------------------------------------------------------------------------------------------------------

## 3. Common O(n) Array Problems

### 3.1 Find the Largest Number

    function findLargest(arr) {
      let largest = arr[0];

      for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) {
          largest = arr[i];
        }
      }

      return largest;
    }

**Explanation:**
- Assume the first element is the largest.
- Compare every remaining element.
- Update the largest value when a bigger number is found.
- Traverse the array once.

**Time: O(n)**
**Space: O(1)**

### 3.2 Find the Smallest Number

    function findSmallest(arr) {
      let smallest = arr[0];

      for (let i = 1; i < arr.length; i++) {
        if (arr[i] < smallest) {
          smallest = arr[i];
        }
      }

      return smallest;
    }

**Explanation:**
- Assume the first element is the smallest.
- Compare every remaining element.
- Update the smallest value when a smaller number is found.
- Traverse the array once.

**Time: O(n)**
**Space: O(1)**

### 3.3 Calculate the Sum of an Array

    function sumArray(arr) {
      let sum = 0;

      for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
      }

      return sum;
    }

**Explanation:**
- Initialize sum with 0.
- Visit every element.
- Add each element to sum.
- Return the final sum.

**Time: O(n)**
**Space: O(1)**

### 3.4 Count Even Numbers

    function countEven(arr) {
      let count = 0;

      for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
          count++;
        }
      }

      return count;
    }

**Explanation:**
- Initialize count with 0.
- Check every array element.
- Increment count when an even number is found.
- Return the total count.

**Time: O(n)**
**Space: O(1)**

---------------------------------------------------------------------------------------------------------------------------------

## 4. Time Complexity vs Space Complexity

### 4.1 O(n) Time and O(1) Space

    function sumToN(n) {
      let sum = 0;

      for (let i = 1; i <= n; i++) {
        sum += i;
      }

      return sum;
    }

**Explanation:**
- The loop executes n times.
- Only a fixed number of variables are used.
- No additional array is created.

**Time: O(n)**
**Space: O(1)**

### 4.2 O(n) Time and O(n) Space

    function createArray(n) {
      let arr = [];

      for (let i = 0; i < n; i++) {
        arr.push(i);
      }

      return arr;
    }

**Explanation:**
- The loop executes n times.
- A new array is created.
- The array stores n elements.
- Memory usage grows with input size.

**Time: O(n)**
**Space: O(n)**

### 4.3 Difference

- Time Complexity measures how the amount of work grows.
- Space Complexity measures how the additional memory usage grows.
- A single loop can have O(n) time and O(1) space.
- Creating an additional array of n elements generally requires O(n) auxiliary space.

---------------------------------------------------------------------------------------------------------------------------------

## 5. Complexity Summary

| Operation             | Time Complexity | Space Complexity |
|-----------------------|-----------------|------------------|
| Single loop           | O(n)            | O(1)             |
| Array traversal       | O(n)            | O(1)             |
| Find largest          | O(n)            | O(1)             |
| Find smallest         | O(n)            | O(1)             |
| Sum of array          | O(n)            | O(1)             |
| Count even numbers    | O(n)            | O(1)             |
| Two sequential loops  | O(n)            | O(1)             |
| Create new array      | O(n)            | O(n)             |

---------------------------------------------------------------------------------------------------------------------------------

## 6. Important Rules

1. A single loop running n times generally means O(n).
2. Traversing an array means O(n).
3. Two sequential loops are added: O(n) + O(n) = O(2n) = O(n).
4. Constants are ignored in Big O notation.
5. Time and Space Complexity are different.
6. Creating additional storage can increase Space Complexity.

---------------------------------------------------------------------------------------------------------------------------------

## 7. Key Takeaway

O(n) means the amount of work grows proportionally to the input size.

Whenever an algorithm visits every element once, it generally has O(n) Time Complexity.

**Next Topic: O(1) - Constant Time Complexity**
