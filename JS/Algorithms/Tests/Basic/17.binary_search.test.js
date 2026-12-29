const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { search } = load('Basic/17.binary_search.js');

const nums = [-1, 0, 3, 5, 9, 12];

test('finds the target in the first example', () => {
    assert.equal(search(nums, 9), 4);
});

test('returns -1 when the target is missing', () => {
    assert.equal(search(nums, 2), -1);
});

test('finds the first and last elements', () => {
    assert.equal(search(nums, -1), 0);
    assert.equal(search(nums, 12), 5);
});

test('returns -1 for targets smaller or bigger than everything', () => {
    assert.equal(search(nums, -100), -1);
    assert.equal(search(nums, 100), -1);
});

test('works with a single element', () => {
    assert.equal(search([5], 5), 0);
    assert.equal(search([5], 4), -1);
});

test('finds every element in an odd-length array', () => {
    const odd = [1, 3, 5, 7, 9];
    odd.forEach((value, index) => assert.equal(search(odd, value), index));
});
