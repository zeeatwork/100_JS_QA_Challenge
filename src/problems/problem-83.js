/**
 * Problem 83: isRetryableStatus
 * Category: Evaluators
 *
 * Return true for 'failed' or 'timed-out'.
 * Examples: 'timed-out' → true
 * Practice focus: ||
 *
 * Timebox: 20 minutes or less.
 */
export function isRetryableStatus(status) {
  return status == 'failed' || status == 'timed-out'
}
