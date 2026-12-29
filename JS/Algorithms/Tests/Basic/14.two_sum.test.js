const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { twoSum } = load('Basic/14.two_sum.js');

// Any order is allowed, so sort before comparing.
const sorted = (pair) => [...pair].sort((a, b) => a - b);

test('finds the pair in the first example', () => {
    assert.deepEqual(sorted(twoSum([2, 7, 11, 15], 9)), [0, 1]);
});

test('finds a pair that is not at the start', () => {
    assert.deepEqual(sorted(twoSum([3, 2, 4], 6)), [1, 2]);
});

test('doesn\'t use the same element twice', () => {
    // The answer is both 3s, not index 0 added to itself.
    assert.deepEqual(sorted(twoSum([3, 3], 6)), [0, 1]);
});

test('works with negative numbers', () => {
    assert.deepEqual(sorted(twoSum([-3, 4, 3, 90], 0)), [0, 2]);
});
