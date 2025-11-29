// palindrome.js

const args = process.argv.slice(2);
const originalInput = args.join(' ').trim();

// Handle empty input
if (!originalInput) {
  console.log('Please enter text.');
  process.exit(1);
}

// Normalize (lowercase + remove non-alphanumeric characters)
const normalized = originalInput.toLowerCase().replace(/[^a-z0-9]/g, '');

if (!normalized) {
  console.log('Please enter text.');
  process.exit(1);
}

const reversed = normalized.split('').reverse().join('');

if (normalized === reversed) {
  console.log('palindrome');
} else {
  console.log('not a palindrome');
}
