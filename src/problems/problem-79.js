/**
 * Problem 79: isSafeId
 * Category: Numbers
 *
 * Return true when an ID is a safe integer.
 * Examples: 9007199254740991 → true
 * Practice focus: Number.isSafeInteger
 *
 * Timebox: 20 minutes or less.
 */
export function isSafeId(id) {
  return Number.isSafeInteger(id)
}
