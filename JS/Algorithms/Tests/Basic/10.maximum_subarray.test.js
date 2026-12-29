const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { maximumSubArray } = load('Basic/10.maximum_subarray.js');

test('the header examples', () => {
    assert.equal(maximumSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
    assert.equal(maximumSubArray([-3, -1, -2]), -1);
});

test('a single element', () => {
    assert.equal(maximumSubArray([5]), 5);
    assert.equal(maximumSubArray([-5]), -5);
});

test('all positive numbers sum the whole array', () => {
    assert.equal(maximumSubArray([1, 2, 3]), 6);
});

test('a dip worth keeping', () => {
    // 5 + -1 + 5 = 9 beats either 5 alone.
    assert.equal(maximumSubArray([5, -1, 5]), 9);
});
