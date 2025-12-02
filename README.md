# Merite

A demo and sample project for testing purposes. This project demonstrates basic Node.js application structure with testing capabilities.

## Features

- **Calculator**: Basic arithmetic operations (add, subtract, multiply, divide)
- **String Utilities**: String manipulation functions (reverse, capitalize, word count, palindrome check)
- **Unit Tests**: Comprehensive test coverage using Node.js built-in test runner
- **Examples**: Demonstration scripts showing usage patterns

## Requirements

- Node.js >= 18.0.0

## Installation

```bash
# Clone the repository
git clone https://github.com/williamkelly-jc/Merite.git
cd Merite

# No external dependencies required - uses only Node.js built-in modules
```

## Usage

### Running the Demo

```bash
# Run the main demo
npm start

# Run the example demo
npm run demo
```

### Using in Your Code

```javascript
const { Calculator, StringUtils } = require('./src/index');

// Calculator example
const calc = new Calculator();
console.log(calc.add(5, 3)); // Output: 8

// String utilities example
const strUtils = new StringUtils();
console.log(strUtils.reverse('hello')); // Output: 'olleh'
```

## Testing

Run the test suite:

```bash
npm test
```

All tests use Node.js built-in test runner (available in Node.js 18+).

## Project Structure

```
Merite/
├── src/
│   ├── index.js           # Main entry point
│   ├── calculator.js      # Calculator class
│   └── string-utils.js    # String utility class
├── tests/
│   ├── calculator.test.js # Calculator tests
│   └── string-utils.test.js # String utilities tests
├── examples/
│   └── demo.js           # Example usage
├── package.json
├── .gitignore
└── README.md
```

## API Reference

### Calculator

- `add(a, b)` - Add two numbers
- `subtract(a, b)` - Subtract b from a
- `multiply(a, b)` - Multiply two numbers
- `divide(a, b)` - Divide a by b (throws error if b is 0)

### StringUtils

- `reverse(str)` - Reverse a string
- `capitalize(str)` - Capitalize first letter
- `countWords(str)` - Count words in a string
- `isPalindrome(str)` - Check if string is a palindrome

## License

ISC