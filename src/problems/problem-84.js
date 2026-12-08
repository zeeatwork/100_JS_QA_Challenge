/**
 * Problem 84: isHealthy
 * Category: Evaluators
 *
 * Return true when errorCount is 0 AND status is 'up'.
 * Examples: 0,'up' → true
 * Practice focus: &&
 *
 * Timebox: 20 minutes or less.
 */
export function isHealthy(errorCount, status) {
  return (errorCount === 0 && status == 'up')
}
