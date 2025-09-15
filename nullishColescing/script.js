const getPropertyWithDefault = (obj, key, defaultValue) =>
  obj[key] ?? defaultValue;

const user = {
  name: "Alice",
  age: 0, // A "falsy" but not "nullish" value
  city: null, // A "nullish" value
  isActive: false,
  // The 'country' property is undefined
};

const name = getPropertyWithDefault(user, "name", "Guest");
console.log(`Name: ${name}`); // Output: Name: Alice

// 2. Property is undefined
const country = getPropertyWithDefault(user, "country", "Unknown");
console.log(`Country: ${country}`); // Output: Country: Unknown

// 3. Property is null
const city = getPropertyWithDefault(user, "city", "Not Specified");
console.log(`City: ${city}`); // Output: City: Not Specified

// 4. Property is 0
const age = getPropertyWithDefault(user, "age", 25);
console.log(`Age: ${age}`); // Output: Age: 0

// 5. Property is false
const activeStatus = getPropertyWithDefault(user, "isActive", true);
console.log(`Is Active: ${activeStatus}`); // Output: Is Active: false
