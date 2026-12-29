const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { longestConsecutive } = load('Intermediate/07.longest_consecutive_sequence.js');

test('the header examples', () => {
    assert.equal(longestConsecutive([100, 4, 200, 1, 3, 2]), 4);
    assert.equal(longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]), 9);
});

test('an empty array', () => {
    assert.equal(longestConsecutive([]), 0);
});

test('duplicates count once', () => {
    assert.equal(longestConsecutive([1, 2, 2, 3]), 3);
});

test('negative numbers', () => {
    assert.equal(longestConsecutive([-2, -1, 0, 5]), 3);
});

test('nothing consecutive', () => {
    assert.equal(longestConsecutive([10, 30, 20]), 1);
});

test('fast enough on 100,000 values', { timeout: 2000 }, () => {
    const nums = Array.from({ length: 100000 }, (_, i) => 100000 - i);
    assert.equal(longestConsecutive(nums), 100000);
});
