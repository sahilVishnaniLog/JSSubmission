function fibonacci(n) {
  if (n < 2) {
    return n;
  }

  return fibonacci(n - 1) + fibonacci(n - 2);
}

const index = 9;
const result = fibonacci(index);

console.log(`The Fibonacci number at index ${index} is: ${result}`);
