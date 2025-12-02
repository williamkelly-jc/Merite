const { Calculator, StringUtils } = require('../src/index');

console.log('=== Merite Demo - Example Usage ===\n');

// Example 1: Using Calculator
console.log('Example 1: Calculator Operations');
console.log('-----------------------------------');
const calculator = new Calculator();

const num1 = 15;
const num2 = 3;

console.log(`Numbers: ${num1} and ${num2}`);
console.log(`Addition: ${num1} + ${num2} = ${calculator.add(num1, num2)}`);
console.log(`Subtraction: ${num1} - ${num2} = ${calculator.subtract(num1, num2)}`);
console.log(`Multiplication: ${num1} × ${num2} = ${calculator.multiply(num1, num2)}`);
console.log(`Division: ${num1} ÷ ${num2} = ${calculator.divide(num1, num2)}`);

// Example 2: Using StringUtils
console.log('\nExample 2: String Utilities');
console.log('-----------------------------------');
const stringUtils = new StringUtils();

const sampleText = 'hello world';
const palindrome = 'A man a plan a canal Panama';

console.log(`Original text: "${sampleText}"`);
console.log(`Reversed: "${stringUtils.reverse(sampleText)}"`);
console.log(`Capitalized: "${stringUtils.capitalize(sampleText)}"`);
console.log(`Word count: ${stringUtils.countWords(sampleText)}`);

console.log(`\nPalindrome test: "${palindrome}"`);
console.log(`Is palindrome? ${stringUtils.isPalindrome(palindrome)}`);

// Example 3: Error handling
console.log('\nExample 3: Error Handling');
console.log('-----------------------------------');
try {
  console.log('Attempting to divide by zero...');
  calculator.divide(10, 0);
} catch (error) {
  console.log(`Error caught: ${error.message}`);
}

// Example 4: Chaining operations
console.log('\nExample 4: Complex Calculations');
console.log('-----------------------------------');
const result = calculator.add(
  calculator.multiply(5, 3),
  calculator.subtract(10, 2)
);
console.log(`(5 × 3) + (10 - 2) = ${result}`);

console.log('\n=== Demo Complete ===');
