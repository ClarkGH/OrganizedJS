const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { containsDuplicate } = load('Basic/12.contains_duplicate.js');

test('the header examples', () => {
    assert.equal(containsDuplicate([1, 2, 3, 1]), true);
    assert.equal(containsDuplicate([1, 2, 3, 4]), false);
});

test('a single element has no duplicate', () => {
    assert.equal(containsDuplicate([1]), false);
});

test('zero and negative duplicates count', () => {
    assert.equal(containsDuplicate([0, 0]), true);
    assert.equal(containsDuplicate([-1, 5, -1]), true);
});
