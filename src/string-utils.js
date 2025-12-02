/**
 * StringUtils class - Utility functions for string manipulation
 */
class StringUtils {
  /**
   * Reverse a string
   * @param {string} str - String to reverse
   * @returns {string} Reversed string
   */
  reverse(str) {
    return str.split('').reverse().join('');
  }

  /**
   * Capitalize first letter of a string
   * @param {string} str - String to capitalize
   * @returns {string} Capitalized string
   */
  capitalize(str) {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  /**
   * Count words in a string
   * @param {string} str - String to count words in
   * @returns {number} Number of words
   */
  countWords(str) {
    if (!str || !str.trim()) return 0;
    return str.trim().split(/\s+/).length;
  }

  /**
   * Check if string is palindrome
   * @param {string} str - String to check
   * @returns {boolean} True if palindrome, false otherwise
   */
  isPalindrome(str) {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleaned === this.reverse(cleaned);
  }
}

module.exports = StringUtils;
