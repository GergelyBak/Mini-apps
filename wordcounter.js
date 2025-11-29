// wordCount.js

// 1. Read command line arguments and join them into a single string
const input = process.argv.slice(2).join(' ').trim();

// 2. Handle empty input
if (!input) {
  console.log('Please provide a sentence.');
  process.exit(1);
}

// 3. Extract words: letters/numbers only, lowercase everything
const words = input.toLowerCase().match(/[a-z0-9]+/g);

// If there are no valid words
if (!words || words.length === 0) {
  console.log('Please provide a sentence.');
  process.exit(1);
}

// 4. Word counter object
const counts = {};

for (const word of words) {
  // If the word is not yet in counts, start from 0, then add 1
  counts[word] = (counts[word] || 0) + 1;
}

// 5. Preserve the order of first appearance
const seen = [];

for (const word of words) {
  if (!seen.includes(word)) {
    seen.push(word);
  }
}

// 6. Build the output string
const parts = seen.map((word) => {
  const displayWord = word === 'i' ? 'I' : word;
  return `${displayWord}:${counts[word]}`;
});

console.log(parts.join(', '));
