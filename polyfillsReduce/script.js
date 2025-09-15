// Attach the polyfill to Array.prototype
Array.prototype.myReduce = function (callback, initialValue) {
  // Check if the method is called on a valid array-like object.
  if (this == null) {
    throw new TypeError("Array.prototype.myReduce called on null or undefined");
  }
  // Check if the provided callback is a function.
  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }

  const array = Object(this);
  const len = array.length;

  let accumulator;
  let startIndex = 0;

  // 1. Determine the starting accumulator and index.
  if (arguments.length >= 2) {
    // If initialValue is provided, use it.
    accumulator = initialValue;
  } else {
    // If no initialValue, check for an empty array.
    if (len === 0) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
    // Use the first element as the accumulator and start iterating from the second.
    accumulator = array[0];
    startIndex = 1;
  }

  // 2. Iterate over the array.
  for (let i = startIndex; i < len; i++) {
    // The callback receives: accumulator, currentValue, currentIndex, array
    accumulator = callback(accumulator, array[i], i, array);
  }

  // 3. Return the final accumulated value.
  return accumulator;
};

// --- USAGE EXAMPLE ---

const numbers = [1, 2, 3, 4, 5];

// Example 1: Summing numbers with an initialValue of 10
const sumWithInitial = numbers.myReduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 10);
console.log(`Sum with initial value of 10: ${sumWithInitial}`); // Output: 25

// Example 2: Summing numbers without an initialValue
const sumWithoutInitial = numbers.myReduce((accumulator, currentValue) => {
  return accumulator + currentValue;
});
console.log(`Sum without initial value: ${sumWithoutInitial}`); // Output: 15
