const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { climbStairs } = load('Basic/19.climbing_stairs.js');

test('the header examples', () => {
    assert.equal(climbStairs(2), 2);
    assert.equal(climbStairs(3), 3);
});

test('one step has one way', () => {
    assert.equal(climbStairs(1), 1);
});

test('the n = 5 trace', () => {
    assert.equal(climbStairs(5), 8);
});

test('n = 45 is right and fast', () => {
    // Plain recursion repeats the same work billions of times here.
    const start = performance.now();
    const ways = climbStairs(45);
    const ms = performance.now() - start;

    assert.equal(ways, 1836311903);
    assert.ok(ms < 1000, `took ${Math.round(ms)}ms; can you avoid solving the same step twice?`);
});
