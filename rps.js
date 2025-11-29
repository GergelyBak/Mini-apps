//read player move from terminal arguments

const playerMove = process.argv[2];
//if no move is provided, show error message and exit
if (!playerMove) {
  console.error('Please provide your move: rock, paper, or scissors.');
  console.log('Example: node rps.js rock');
  process.exit(1);
}
//convert to lovercase
const playerMoveLower = playerMove.toLowerCase();
//validate player move
const validMoves = ['rock', 'paper', 'scissors'];

if (!validMoves.includes(playerMoveLower)) {
  console.error('Invalid move. Please choose rock, paper, or scissors.');
  process.exit(1);
}
//generate computer move
const computerMove = ['rock', 'paper', 'scissors'][
  Math.floor(Math.random() * 3)
];
//first line of output
console.log(`You played: ${playerMoveLower}, Computer played: ${computerMove}`);
//determine winner
if (playerMoveLower === computerMove) {
  console.log("It's a tie!");
} else if (
  (playerMoveLower === 'rock' && computerMove === 'scissors') ||
  (playerMoveLower === 'paper' && computerMove === 'rock') ||
  (playerMoveLower === 'scissors' && computerMove === 'paper')
) {
  console.log('You win!');
} else {
  console.log('Computer wins!');
}
