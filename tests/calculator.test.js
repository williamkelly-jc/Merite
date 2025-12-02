const { test } = require('node:test');
const assert = require('node:assert');
const Calculator = require('../src/calculator');

test('Calculator - add', () => {
  const calc = new Calculator();
  assert.strictEqual(calc.add(2, 3), 5);
  assert.strictEqual(calc.add(-1, 1), 0);
  assert.strictEqual(calc.add(0, 0), 0);
  assert.strictEqual(calc.add(100, 200), 300);
});

test('Calculator - subtract', () => {
  const calc = new Calculator();
  assert.strictEqual(calc.subtract(5, 3), 2);
  assert.strictEqual(calc.subtract(10, 10), 0);
  assert.strictEqual(calc.subtract(0, 5), -5);
  assert.strictEqual(calc.subtract(-5, -3), -2);
});

test('Calculator - multiply', () => {
  const calc = new Calculator();
  assert.strictEqual(calc.multiply(3, 4), 12);
  assert.strictEqual(calc.multiply(0, 100), 0);
  assert.strictEqual(calc.multiply(-2, 5), -10);
  assert.strictEqual(calc.multiply(-3, -3), 9);
});

test('Calculator - divide', () => {
  const calc = new Calculator();
  assert.strictEqual(calc.divide(10, 2), 5);
  assert.strictEqual(calc.divide(9, 3), 3);
  assert.strictEqual(calc.divide(0, 5), 0);
  assert.strictEqual(calc.divide(-10, 2), -5);
});

test('Calculator - divide by zero throws error', () => {
  const calc = new Calculator();
  assert.throws(
    () => calc.divide(10, 0),
    { message: 'Cannot divide by zero' }
  );
});
