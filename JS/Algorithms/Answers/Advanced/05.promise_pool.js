/*
Promise Pool (unit 13: frontend coding round)

Given an array of tasks and a limit, run the tasks with no more than limit of
them in flight at once. A task is a function that takes no arguments and
returns a promise. Return a promise that resolves to every task's result, in
the same order as tasks (not the order they finish). If any task rejects,
reject with that error and don't start any more tasks.

const wait = (ms, value) => () => new Promise((r) => setTimeout(() => r(value), ms));
await runWithLimit([wait(300, 'a'), wait(100, 'b'), wait(200, 'c')], 2)  ->  ['a', 'b', 'c']
  // b finishes first, then c starts while a is still running.
await runWithLimit([], 3)  ->  []

Constraints: 1 <= limit, 0 <= tasks.length <= 10^4. Don't use any library.

Say out loud first: what goes wrong with Promise.all(tasks.map((t) => t())), and what goes wrong with running them one by one.
Say how each finished task starts the next one, and how you keep the results in order.
Follow-up: a version that never rejects and gives back { status, value } or { status, reason } for each task, like Promise.allSettled.
Where it shows up: uploading 50 files without opening 50 connections, or calling a rate-limited API.
After coding: draw a timeline for the example (what's running at each moment), then the empty array and a rejection.

Answer: not written yet (pen and paper first)
*/
function runWithLimit(tasks, limit) {

}

module.exports = { runWithLimit };
