/**
 * Problem 88: isWithinDuration
 * Category: Evaluators
 *
 * Return true when duration is between 1 and 10 minutes inclusive.
 * Examples: 1 → true; 10 → true; 11 → false
 * Practice focus: >= && <=
 *
 * Timebox: 20 minutes or less.
 */
export function isWithinDuration(duration) {
  return (duration >= 1 && duration <= 10)
}
