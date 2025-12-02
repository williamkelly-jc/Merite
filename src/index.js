const Calculator = require('./calculator');
const StringUtils = require('./string-utils');

// Export all modules
module.exports = {
  Calculator,
  StringUtils
};

// Demo when run directly
if (require.main === module) {
  console.log('=== Merite Demo Project ===\n');
  
  // Calculator demo
  console.log('Calculator Demo:');
  const calc = new Calculator();
  console.log(`  5 + 3 = ${calc.add(5, 3)}`);
  console.log(`  10 - 4 = ${calc.subtract(10, 4)}`);
  console.log(`  6 * 7 = ${calc.multiply(6, 7)}`);
  console.log(`  20 / 4 = ${calc.divide(20, 4)}`);
  
  // String utils demo
  console.log('\nString Utils Demo:');
  const strUtils = new StringUtils();
  console.log(`  Reverse "hello" = "${strUtils.reverse('hello')}"`);
  console.log(`  Capitalize "world" = "${strUtils.capitalize('world')}"`);
  console.log(`  Word count in "Hello world test" = ${strUtils.countWords('Hello world test')}`);
  console.log(`  Is "racecar" a palindrome? ${strUtils.isPalindrome('racecar')}`);
  console.log(`  Is "hello" a palindrome? ${strUtils.isPalindrome('hello')}`);
  
  console.log('\nDemo completed successfully!');
}
