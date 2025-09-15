const mergeObjects = (obj1, obj2) => ({ ...obj1, ...obj2 });

const userProfile = {
  name: "john",
  age: 30,
  email: "john@gmail.com",
};

const userSettings = {
  theme: "dark",
  notifications: true,
  email: "john@newmail.com", // This will override the email in userProfile
};

// Merge the two objects
const mergedUser = mergeObjects(userProfile, userSettings);

console.log("Merged Object:", mergedUser);

console.log("Original userProfile:", userProfile); // Unchanged
// Expected Output: Original userProfile: { name: 'Alex', age: 30, email: 'alex@example.com' }
