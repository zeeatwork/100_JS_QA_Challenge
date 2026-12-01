/**
 * Problem 56: Numbers drill
 * Category: Numbers
 * Type: Drill
 *
 * Three short reps. All three can be solved with the same method.
 * Work out which one, then use it in every function, even where
 * another approach would also pass. Stuck? See docs/hints.md.
 *
 * 1. parseDurationMs(text)
 *    Return the number from a duration like '250ms'.
 *    Examples: '250ms' → 250; '  1200ms' → 1200
 *
 * 2. parseStoryPoints(estimate)
 *    Return a story point estimate as a number. When the
 *    estimate is empty or not a number, return NaN.
 *    Examples: '5 pts' → 5; '' → NaN
 *
 * 3. getMajorVersion(fixVersion)
 *    Return the major version number from a ticket's Fix Version.
 *    Examples: '2.4.1' → 2
 *
 * Run: node --test tests/problem-56.test.js
 * Timebox: 20 minutes or less.
 */
export function parseDurationMs(text) {
  return parseInt(text.slice(0, -2));
}

export function parseStoryPoints(estimate) {
  const points = parseInt(estimate, 10);
  return points;
}

export function getMajorVersion(fixVersion) {
  return parseInt(fixVersion);
}
