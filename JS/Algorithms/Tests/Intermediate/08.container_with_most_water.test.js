const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { maxArea } = load('Intermediate/08.container_with_most_water.js');

test('the header examples', () => {
    assert.equal(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]), 49);
    assert.equal(maxArea([1, 1]), 1);
});

test('a zero-height line holds nothing', () => {
    assert.equal(maxArea([0, 5]), 0);
});

test('the best pair is in the middle', () => {
    assert.equal(maxArea([1, 2, 9, 9, 2, 1]), 9);
});

test('equal lines at both ends', () => {
    assert.equal(maxArea([4, 3, 2, 1, 4]), 16);
});

test('fast enough on 100,000 lines', { timeout: 2000 }, () => {
    const height = Array.from({ length: 100000 }, (_, i) => i % 10000);
    assert.equal(typeof maxArea(height), 'number');
});
