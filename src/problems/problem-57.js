/**
 * Problem 57: Numbers drill
 * Category: Numbers
 * Type: Drill
 *
 * Three short reps. All three can be solved with the same method.
 * Work out which one, then use it in every function, even where
 * another approach would also pass. Stuck? See docs/hints.md.
 *
 * 1. getSlowestDuration(a, b, c)
 *    Return the longest of three test durations.
 *    Examples: (120, 450, 300) → 450
 *
 * 2. atLeastOneWorker(requested)
 *    Return the requested worker count, but never less than 1.
 *    Examples: 0 → 1; 4 → 4
 *
 * 3. getOverrunMs(budgetMs, actualMs)
 *    Return how many milliseconds a test ran over its budget.
 *    A test that finished on time has an overrun of 0.
 *    Examples: (1000, 1250) → 250; (1000, 800) → 0
 *
 * Run: node --test tests/problem-57.test.js
 * Timebox: 20 minutes or less.
 */
export function getSlowestDuration(a, b, c) {
  return Math.max(a, b, c);
}

export function atLeastOneWorker(requested) {
  let minimum_value = 1;
  return Math.max(minimum_value, requested);
}

export function getOverrunMs(budgetMs, actualMs) {
  const minimum_overrun = 0;
  let actualOverrun = actualMs - budgetMs;
  return Math.max(minimum_overrun, actualOverrun);
}
