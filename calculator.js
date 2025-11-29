// creating a function for the calculator
function calculator(numInput1, operator, numInput2) {
  const num1 = Number(numInput1);
  const num2 = Number(numInput2);

  // Validate the input
  if (Number.isNaN(num1) || Number.isNaN(num2)) {
    return 'Invalid input. Please enter valid numbers.';
  }

  // dividing with zero check
  if (operator === '/' || operator === ':') {
    if (num2 === 0) {
      return 'Cannot divide by zero.';
    }
    return String(num1 / num2);
  }

  // other operations
  if (operator === '+') {
    return String(num1 + num2);
  } else if (operator === '-') {
    return String(num1 - num2);
  } else if (operator === '*') {
    return String(num1 * num2);
  } else {
    return 'Invalid operator. Please use one of +, -, *, /.';
  }
}

// terminal input handling
const numInput1 = process.argv[2];
const operator = process.argv[3];
const numInput2 = process.argv[4];

// check if all inputs are provided
if (!numInput1 || !operator || !numInput2) {
  console.log('Usage: node calculator.js <number1> <operator> <number2>');
  console.log('Example: node calculator.js 10 + 5');
} else {
  const result = calculator(numInput1, operator, numInput2);
  console.log(result);
}
