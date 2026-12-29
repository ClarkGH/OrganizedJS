const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { threeSum } = load('Intermediate/02.three_sum.js');

// Any order is allowed, inside each triplet and in the list, so sort both before comparing.
// `v + 0` turns -0 into 0: they're equal with ===, but deepEqual tells them apart.
const normalize = (triplets) =>
    triplets.map((t) => t.map((v) => v + 0).sort((a, b) => a - b)).sort((a, b) => a.join() < b.join() ? -1 : 1);

test('the header examples', () => {
    assert.deepEqual(normalize(threeSum([-1, 0, 1, 2, -1, -4])), normalize([[-1, -1, 2], [-1, 0, 1]]));
    assert.deepEqual(normalize(threeSum([0, 1, 1])), []);
    assert.deepEqual(normalize(threeSum([0, 0, 0])), [[0, 0, 0]]);
});

test('no triplet shows up twice, even with repeated values', () => {
    assert.deepEqual(normalize(threeSum([-2, 0, 0, 2, 2])), [[-2, 0, 2]]);
    assert.deepEqual(normalize(threeSum([0, 0, 0, 0])), [[0, 0, 0]]);
});

test('all positive numbers have no answer', () => {
    assert.deepEqual(normalize(threeSum([1, 2, 3])), []);
});

test('finds every triplet', () => {
    assert.deepEqual(
        normalize(threeSum([-4, -2, -1, 0, 1, 2, 3])),
        normalize([[-4, 1, 3], [-2, -1, 3], [-2, 0, 2], [-1, 0, 1]]),
    );
});
