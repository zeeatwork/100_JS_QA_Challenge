/**
 * Problem 86: selectWorkerCount
 * Category: Evaluators
 *
 * Return requested workers or 1 when the value is nullish.
 * Examples: null → 1; 0 → 0
 * Practice focus: ??
 *
 * Timebox: 20 minutes or less.
 */
export function selectWorkerCount(workers) {
  return workers ??= 1
}
