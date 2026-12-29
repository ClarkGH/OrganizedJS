const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { topKFrequent } = load('Intermediate/06.top_k_frequent.js');

const sorted = (arr) => [...arr].sort((a, b) => a - b);

test('the header examples', () => {
    assert.deepEqual(sorted(topKFrequent([1, 1, 1, 2, 2, 3], 2)), [1, 2]);
    assert.deepEqual(sorted(topKFrequent([1], 1)), [1]);
});

test('negative numbers and zero', () => {
    assert.deepEqual(sorted(topKFrequent([-1, -1, 0, 0, 0, 5], 2)), [-1, 0]);
});

test('k equals the number of different values', () => {
    assert.deepEqual(sorted(topKFrequent([4, 4, 7], 2)), [4, 7]);
});

test('the most frequent value is not the first one seen', () => {
    assert.deepEqual(topKFrequent([3, 1, 1, 2, 1, 2, 2, 2], 1), [2]);
});
