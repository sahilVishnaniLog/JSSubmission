const filterAndMap = (numbers, filterFunc, mapFunc) => {
  return numbers.filter(filterFunc).map(mapFunc);
};

//Define the input data
const initialNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

//Define the callback functions
const isEven = (num) => num % 2 === 0;
const square = (num) => num * num;

const result = filterAndMap(initialNumbers, isEven, square);

//Log the output
console.log(result);
