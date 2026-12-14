/*
Deep Clone (unit 13: frontend coding round)

Write deepClone(value), which returns a copy that shares nothing with the
original: changing the copy never changes the original, at any depth. It must
handle plain objects, arrays, Date, Map, Set, and objects that point back at
themselves (cycles). Primitives (numbers, strings, booleans, null, undefined)
come back as they are. Functions can be returned as they are too.

const a = { n: 1, list: [1, { x: 2 }], when: new Date(0) };
const b = deepClone(a);
b.list[1].x = 99;          ->  a.list[1].x is still 2
b.when === a.when          ->  false, but b.when.getTime() === 0

const loop = { name: 'loop' }; loop.self = loop;
const c = deepClone(loop);
c.self === c               ->  true (the copy points at itself, not at the original)

Constraints: no structuredClone, no JSON.parse(JSON.stringify(...)), no
library. Keys can be strings only (skip symbol keys and class instances).

Say out loud first: why the JSON trick fails (name three things it gets wrong), and what a shallow copy ({ ...a }) gets wrong.
Say how you'll notice a cycle, and why a WeakMap fits better than a Map here.
Follow-up: deepEqual(a, b), with the same types and cycles.
After coding: trace the loop example by hand (what's in your seen map after each step), then one edge case.

Answer: not written yet (pen and paper first)
*/
function deepClone(value) {

}

module.exports = { deepClone };
