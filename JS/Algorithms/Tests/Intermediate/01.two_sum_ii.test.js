const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { twoSum } = load('Intermediate/01.two_sum_ii.js');

test('the header examples, counting from 1', () => {
    assert.deepEqual(twoSum([2, 7, 11, 15], 9), [1, 2]);
    assert.deepEqual(twoSum([-1, 0], -1), [1, 2]);
});

test('the pair is not next to each other', () => {
    assert.deepEqual(twoSum([2, 3, 4], 6), [1, 3]);
    assert.deepEqual(twoSum([2, 7, 11, 15], 18), [2, 3]);
});

test('duplicate values', () => {
    assert.deepEqual(twoSum([1, 1, 3], 2), [1, 2]);
});

test('negative numbers', () => {
    assert.deepEqual(twoSum([-3, -1, 0, 2], -4), [1, 2]);
});
