const isPrime = (num) => {
  // Prime numbers must be greater than 1.
  if (num <= 1) {
    return false;
  }
  // Create an array of potential divisors from 2 up to the square root of the number.
  const potentialDivisors = Array.from(
    { length: Math.floor(Math.sqrt(num)) - 1 },
    (_, i) => i + 2
  );

  return potentialDivisors.every((divisor) => num % divisor !== 0);
};

const findPrimeNumbers = (numbers) => numbers.filter(isPrime);

const numbersArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
const primes = findPrimeNumbers(numbersArray);

console.log(primes); // Expected Output: [2, 3, 5, 7, 11, 13]
