/**
 * Problem 61: startsWithQa
 * Category: Strings
 *
 * Return true when a ticket key starts with 'QA-'.
 * Examples: 'QA-20' → true
 * Practice focus: startsWith
 *
 * Timebox: 20 minutes or less.
 */
export function startsWithQa(ticketKey) {
  return ticketKey.slice(0,3) === 'QA-'
}
