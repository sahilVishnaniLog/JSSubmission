const replaceAllOccurrences = (str, target, replacement) => {
  return str.replaceAll(target, replacement);
};

const originalSentence =
  "The quick brown fox jumps over the lazy dog. The dog was very lazy.";

// Replace all occurrences of "lazy" with "active"
const newSentence = replaceAllOccurrences(originalSentence, "lazy", "active");

console.log(`Original: "${originalSentence}"`);
console.log(`Modified: "${newSentence}"`);
// Expected Output: Modified: "The quick brown fox jumps over the active dog. The dog was very active."

// Replace all occurrences of "The" with "A"
const anotherSentence = replaceAllOccurrences(originalSentence, "The", "A");
console.log(`Another modification: "${anotherSentence}"`);
// Expected Output: Another modification: "A quick brown fox jumps over the lazy dog. A dog was very lazy."
