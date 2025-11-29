const secretNumber = Math.floor(Math.random() * 10) + 1;
const guessInput = process.argv[2];

// Check if input is provided
if (!guessInput) {
  console.error('Please provide a number between 1 and 10 as an argument.');
} else {
  const guess = Number(guessInput);
  // Validate the input
  if (Number.isNaN(guess)) {
    console.log('Invalid input. Please enter a number.');
  } else if (guess < 1 || guess > 10) {
    console.log('Guess must be between 1 and 10.');
  } else if (guess < secretNumber) {
    console.log('Too low! Try again.');
  } else if (guess > secretNumber) {
    console.log('Too high! Try again.');
  } else {
    console.log('Correct!');
  }
}
