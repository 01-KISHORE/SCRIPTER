export function factorialOf(num) {
  let factorial = 1;
  for (let i = 1; i <= num; i++)
    factorial = factorial * i;
  return factorial;
}

export function isPalindrome(num) {
  let original = num;
  let reverse = 0;
  while (num > 0) {
    let reminder = num % 10;
    reverse = reverse * 10 + reminder;
    num = Math.floor(num / 10);
  }
  if (reverse === original) {
    return true;
  } else {
    return false;
  }
}

export function sunToN(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum = sum + i;
  }
  return sum;
}

export function smallestNumberOfArray(arr) {
  let smallest = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < smallest)
      smallest = arr[i];
  }
  return smallest;
}

export function largestNumberOfArray(arr) {
  let largest = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i]
    }
  }
  return largest;
}

export function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) return false;
  }
  return true
}

export function isEven(num) {
  if (isNaN(num)) {
    throw new Error(`"${num}" is not a number`);
  } else {
    return (Number(num) % 2 === 0 ? true : false);
  }
}
