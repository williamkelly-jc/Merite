const { test } = require('node:test');
const assert = require('node:assert');
const StringUtils = require('../src/string-utils');

test('StringUtils - reverse', () => {
  const utils = new StringUtils();
  assert.strictEqual(utils.reverse('hello'), 'olleh');
  assert.strictEqual(utils.reverse('abc'), 'cba');
  assert.strictEqual(utils.reverse(''), '');
  assert.strictEqual(utils.reverse('a'), 'a');
});

test('StringUtils - capitalize', () => {
  const utils = new StringUtils();
  assert.strictEqual(utils.capitalize('hello'), 'Hello');
  assert.strictEqual(utils.capitalize('world'), 'World');
  assert.strictEqual(utils.capitalize('a'), 'A');
  assert.strictEqual(utils.capitalize(''), '');
  assert.strictEqual(utils.capitalize('Hello'), 'Hello');
});

test('StringUtils - countWords', () => {
  const utils = new StringUtils();
  assert.strictEqual(utils.countWords('hello world'), 2);
  assert.strictEqual(utils.countWords('one two three'), 3);
  assert.strictEqual(utils.countWords('single'), 1);
  assert.strictEqual(utils.countWords(''), 0);
  assert.strictEqual(utils.countWords('  '), 0);
  assert.strictEqual(utils.countWords('  hello   world  '), 2);
});

test('StringUtils - isPalindrome', () => {
  const utils = new StringUtils();
  assert.strictEqual(utils.isPalindrome('racecar'), true);
  assert.strictEqual(utils.isPalindrome('hello'), false);
  assert.strictEqual(utils.isPalindrome('a'), true);
  assert.strictEqual(utils.isPalindrome('A man a plan a canal Panama'), true);
  assert.strictEqual(utils.isPalindrome('Was it a car or a cat I saw'), true);
  assert.strictEqual(utils.isPalindrome('not a palindrome'), false);
});
