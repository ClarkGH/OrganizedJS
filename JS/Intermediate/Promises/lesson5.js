// Promises: Promise.all vs Promise.allSettled (ES2020), and Promise.any (ES2021)
// Not written yet. To cover:
// - all: rejects on the first failure; the other promises keep running, nothing waits for them
// - allSettled: never rejects; one { status, value } or { status, reason } per promise, in input order
// - choosing: every piece required → all; each piece optional → allSettled
// - logging the failures from allSettled's results, and carrying on
// - any: the first success wins; AggregateError when every one fails
// - real case: a game boot preloading sounds, where one missing file shouldn't stop the game
